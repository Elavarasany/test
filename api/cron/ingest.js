const SEARCH_TERMS = [
  "java developer",
  "spring boot developer",
  "java backend developer",
  "software engineer",
  "software developer",
  "full stack developer"
];
const CITIES = ["Chennai", "Bengaluru"];
const MIN_SALARY = 350000;
const MIN_SCORE = 60;
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

function send(res, status, body) {
  res.status(status).setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

function cityName(value) {
  const s = String(value || "").toLowerCase();
  if (s.includes("chennai")) return "Chennai";
  if (s.includes("bengaluru") || s.includes("bangalore")) return "Bengaluru";
  return "";
}

function isRecent(created) {
  const timestamp = Date.parse(created || "");
  const age = Date.now() - timestamp;
  return Number.isFinite(timestamp) && age >= 0 && age <= MAX_AGE_MS;
}

function isFresherEligible(text) {
  const value = String(text || "");
  const explicitlyFreshGraduate = /\b(fresher|freshers|entry[- ]level|graduate trainee|graduate engineer trainee|software engineer trainee|new grad|recent graduate|campus hire)\b/i.test(value);
  const zeroToOneYear = /\b0\s*(?:-|to)\s*1\s*(?:years?|yrs?)\b/i.test(value);
  const zeroToTwoYears = /\b0\s*(?:-|to)\s*2\s*(?:years?|yrs?)\b/i.test(value);
  const oneToTwoYears = /\b1\s*(?:-|to)\s*2\s*(?:years?|yrs?)\b/i.test(value);
  if (oneToTwoYears && !explicitlyFreshGraduate && !zeroToOneYear) return false;
  return explicitlyFreshGraduate || zeroToOneYear || (zeroToTwoYears && explicitlyFreshGraduate);
}

function isRemoteListing(text) {
  return /\b(remote[- ]only|fully remote|work from home|wfh|100% remote|remote position)\b/i.test(String(text || ""));
}

function scoreJob(title, description) {
  const t = String(title || "").toLowerCase();
  const d = String(description || "").toLowerCase();
  const all = t + " " + d;
  let score = 0;
  if (/\bjava\b/.test(t)) score += 25;
  else if (/\bjava\b/.test(d)) score += 18;
  if (/spring\s*boot/.test(all)) score += 18;
  if (/\b(backend|back-end|server[- ]side|api developer)\b/.test(t)) score += 12;
  else if (/\b(rest api|restful|microservices|backend)\b/.test(d)) score += 8;
  if (/\b(rest api|restful api|web services)\b/.test(all)) score += 8;
  if (/\b(hibernate|jpa)\b/.test(all)) score += 7;
  if (/\b(mysql|postgresql|postgres|tidb|sql)\b/.test(all)) score += 7;
  if (/\b(spring security|jwt|oauth)\b/.test(all)) score += 4;
  if (/\b(react|javascript)\b/.test(all)) score += 4;
  if (/\b(software engineer|associate software engineer|software developer|java developer|backend developer|application developer)\b/.test(t)) score += 8;
  if (/\b(full[- ]stack)\b/.test(t)) score += 8;
  if (/\bmicroservices\b/.test(all)) score += 5;
  return Math.min(100, score);
}

function extractSkills(text) {
  const terms = [
    ["Java", /\bjava\b/i],
    ["Spring Boot", /spring\s*boot/i],
    ["Spring Security", /spring security/i],
    ["REST APIs", /rest(?:ful)? apis?/i],
    ["Hibernate", /hibernate/i],
    ["JPA", /\bjpa\b/i],
    ["MySQL", /mysql/i],
    ["PostgreSQL", /postgres(?:ql)?/i],
    ["SQL", /\bsql\b/i],
    ["JWT", /\bjwt\b/i],
    ["React", /\breact\b/i],
    ["Microservices", /microservices/i],
    ["Git", /\bgit\b/i]
  ];
  return terms.filter(function (entry) { return entry[1].test(text); }).map(function (entry) { return entry[0]; });
}

function salaryLabel(min, max) {
  const low = (min / 100000).toFixed(1);
  if (!max || max < min) return "₹" + low + " LPA";
  return "₹" + low + "–" + (max / 100000).toFixed(1) + " LPA";
}

function normalizeLink(value) {
  try {
    const u = new URL(value);
    u.hash = "";
    return u.toString().replace(/\/$/, "");
  } catch (_) {
    return String(value || "").trim();
  }
}

function sameJob(existing, candidate) {
  const a = normalizeLink(existing.link);
  const b = normalizeLink(candidate.link);
  if (a && b && a === b) return true;
  return String(existing.role || "").trim().toLowerCase() === candidate.role.toLowerCase() &&
    String(existing.company || "").trim().toLowerCase() === candidate.company.toLowerCase() &&
    cityName(existing.city) === candidate.city;
}

async function supabaseRequest(path, method, body) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  const headers = {
    apikey: key,
    Authorization: "Bearer " + key,
    "Content-Type": "application/json"
  };
  if (body !== undefined) headers.Prefer = "return=minimal";
  const response = await fetch(url + "/rest/v1/" + path, {
    method: method,
    headers: headers,
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const raw = await response.text();
  if (!response.ok) throw new Error("Supabase " + method + " failed (" + response.status + "): " + raw.slice(0, 500));
  return raw ? JSON.parse(raw) : null;
}

async function fetchAdzuna(term, city) {
  const params = new URLSearchParams({
    app_id: process.env.ADZUNA_APP_ID,
    app_key: process.env.ADZUNA_APP_KEY,
    results_per_page: "50",
    what: term,
    where: city,
    sort_by: "date",
    sort_direction: "down",
    max_days_old: "7",
    "content-type": "application/json"
  });
  const url = "https://api.adzuna.com/v1/api/jobs/in/search/1?" + params.toString();
  const response = await fetch(url, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error("Adzuna request failed (" + response.status + ") for " + term + " in " + city);
  const data = await response.json();
  return Array.isArray(data.results) ? data.results : [];
}

function toCandidate(job) {
  const title = String(job.title || "").trim();
  const company = String(job.company && job.company.display_name || "").trim();
  const locationText = String(job.location && job.location.display_name || "");
  const city = cityName(locationText);
  const description = String(job.description || "");
  const combined = title + " " + description;
  const min = Number(job.salary_min);
  const max = Number(job.salary_max);
  const advertised = String(job.salary_is_predicted) === "0" || job.salary_is_predicted === false;
  if (!title || !company || !city || !job.redirect_url) return null;
  if (!isRecent(job.created)) return null;
  if (!advertised || !Number.isFinite(min) || min < MIN_SALARY) return null;
  if (isRemoteListing(combined)) return null;
  if (!isFresherEligible(combined)) return null;
  const score = scoreJob(title, description);
  if (score < MIN_SCORE) return null;
  const skills = extractSkills(combined);
  return {
    role: title,
    company: company,
    city: city,
    salary: salaryLabel(min, max),
    posted: new Date(job.created).toISOString().slice(0, 10),
    score: score,
    status: "Saved",
    source: "Adzuna",
    link: job.redirect_url,
    skills: skills,
    notes: "Fresher eligibility is explicitly mentioned in the listing. Match score is rule-based; verify the full job description before applying."
  };
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") return send(res, 405, { error: "Method not allowed" });
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.authorization !== "Bearer " + secret) return send(res, 401, { error: "Unauthorized" });

  const required = ["SUPABASE_URL", "SUPABASE_PUBLISHABLE_KEY", "ADZUNA_APP_ID", "ADZUNA_APP_KEY"];
  const missing = required.filter(function (key) { return !process.env[key]; });
  if (missing.length) return send(res, 503, { error: "Missing server configuration", missing: missing });

  try {
    const collected = [];
    const sourceErrors = [];
    const searches = [];
    for (const city of CITIES) {
      for (const term of SEARCH_TERMS) {
        searches.push({ city: city, term: term });
      }
    }
    const results = await Promise.all(searches.map(async function (search) {
      try {
        return { search: search, jobs: await fetchAdzuna(search.term, search.city) };
      } catch (error) {
        return { search: search, error: error.message, jobs: [] };
      }
    }));
    results.forEach(function (result) {
      if (result.error) sourceErrors.push({ city: result.search.city, term: result.search.term, error: result.error });
      result.jobs.forEach(function (job) {
        const candidate = toCandidate(job);
        if (candidate && !collected.some(function (item) { return sameJob(item, candidate); })) collected.push(candidate);
      });
    });

    if (sourceErrors.length === searches.length) {
      return send(res, 502, { error: "All Adzuna searches failed", details: sourceErrors });
    }

    const existing = await supabaseRequest(
      "job_openings?select=id,role,company,city,link,status&limit=1000",
      "GET"
    );
    const known = Array.isArray(existing) ? existing : [];
    let inserted = 0;
    let refreshed = 0;

    for (const candidate of collected) {
      const match = known.find(function (row) { return sameJob(row, candidate); });
      const payload = {
        role: candidate.role,
        company: candidate.company,
        city: candidate.city,
        salary: candidate.salary,
        posted: candidate.posted,
        score: candidate.score,
        source: candidate.source,
        link: candidate.link,
        skills: candidate.skills,
        notes: candidate.notes,
        updated_at: new Date().toISOString()
      };
      if (match) {
        await supabaseRequest("job_openings?id=eq." + encodeURIComponent(match.id), "PATCH", payload);
        refreshed++;
      } else {
        const row = Object.assign({}, payload, {
          status: "Saved",
          user_id: null,
          created_at: new Date().toISOString()
        });
        await supabaseRequest("job_openings", "POST", row);
        inserted++;
        known.push(Object.assign({ id: "new-" + inserted }, row));
      }
    }

    return send(res, 200, {
      ok: true,
      source: "Adzuna",
      searches: searches.length - sourceErrors.length,
      sourceErrors: sourceErrors,
      qualifyingFound: collected.length,
      inserted: inserted,
      refreshed: refreshed,
      filters: {
        postedWithinDays: 7,
        minimumAdvertisedSalaryINR: MIN_SALARY,
        minimumMatchScore: MIN_SCORE,
        cities: CITIES,
        remoteJobsExcluded: true,
        fresherEligibilityRequired: true,
        includedRoleFamilies: ["Java/backend", "software engineering", "software development", "full stack", "application development"]
      }
    });
  } catch (error) {
    return send(res, 500, { error: "Ingestion failed", detail: error.message });
  }
};
