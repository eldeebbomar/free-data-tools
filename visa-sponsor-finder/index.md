# Find H-1B & green-card visa sponsors + salary data

> An H-1B visa sponsor lookup finds U.S. employers that have filed visa sponsorship paperwork for a given role and location. This free tool builds a ready-to-run query (role, city, max results) and previews the exact output shape. You then run it live on the backing Apify actor, which reads official U.S. Department of Labor LCA and PERM disclosure data. Runs are pay-as-you-go.

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [Jobs & Visas](https://datatooly.xyz/category/jobs-visas/)
- URL: https://datatooly.xyz/visa-sponsor-finder/
- Backing Apify actor: [visa-sponsor-tracker](https://apify.com/constructive_calm/visa-sponsor-tracker?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Find H-1B software engineer sponsors in California](https://apify.com/constructive_calm/visa-sponsor-tracker/examples/h1b-software-engineer-sponsors-california?fpr=v77kxu)
- Updated: 2026-12-30
- Full guide: [PERM Disclosure Data FY2026 in Python: Green Card Sponsors](https://datatooly.xyz/guides/perm-disclosure-data-python-green-card-sponsors/)

Enter a role and city and preview the H-1B and green-card sponsors the actor ranks from U.S. Department of Labor disclosure data: filings, approval rate and median salary per employer.

## Key takeaways

- This page is a query builder: you set a role, city, and result cap, see a sample of the output fields, then run the query live on the Apify actor — it does not fetch live sponsor results inside your browser.
- Data comes from official U.S. Department of Labor (OFLC) LCA and PERM disclosure files, the same public records third-party H-1B sites index.
- Results identify employers that filed H-1B, H-1B1, E-3, or PERM green-card paperwork, with job titles, offered wages, work locations, and filing outcomes.
- An LCA filing is a prerequisite step, not proof an H-1B was approved — read filing counts and approval outcomes accordingly.
- The backing actor has no free trial. It charges $0.002 per employer row, $0.005 per filing and $0.015 per 10,000 DOL filings read, plus a start fee of $0.04 at the default 4 GB memory.
- Coverage is U.S. visa programs only; fiscal years from FY2008 onward are selectable, and DOL publishes new disclosure data quarterly.

## How to use it

1. **Choose the sponsor-finder mode** — Keep the mode set to sponsor-finder. This is the option that lists employers who have filed visa sponsorship paperwork for a particular role, rather than profiling a single company or returning raw filings.
2. **Enter the role and city** — Type the job role you want to target (for example, 'software engineer' or 'data analyst') and the city where you want sponsors. Leaving city blank broadens the search nationwide; adding it narrows results to that local labor market.
3. **Set a result cap** — Set maxItems to limit how many results the run returns (the example uses 50). A smaller cap keeps the run cheap and fast while you test; raise it once you know the query returns what you need.
4. **Preview the output shape** — Review the sample output on this page to confirm the fields you will get — employer name, job title, offered and prevailing wage, work location, visa type, and filing outcome. This is a fixed example, not live data.
5. **Run the query live on the actor** — Send the generated config to the backing Apify actor to fetch real results from the DOL disclosure files. It is pay-as-you-go with no free trial, so start with a small result cap.

## Example output

Real output captured on December 12, 2026 from the visa-sponsor-tracker actor. Your results will differ.

| employer | role | filings | approvalRate | medianSalary |
| --- | --- | --- | --- | --- |
| STRIPE, LLC | Software Engineer | 22 | 100 | 190400 |
| STRIPE, LLC | Machine Learning Engineer | 4 | 100 | 180000 |
| STRIPE, LLC | Product Manager | 3 | 100 | 178600 |
| STRIPE, LLC | Data Scientist | 2 | 100 | 208950 |
| STRIPE, LLC | Financial Data Analyst | 2 | 100 | 114550 |

## Free: run this yourself

The US Department of Labor publishes every H-1B labor condition application as a free Excel file. This script downloads the newest quarter once and filters it with the values you entered.

Example values: software engineer in Seattle. The form on the page fills in your own.

- [DOL page with every disclosure file](https://www.dol.gov/agencies/eta/foreign-labor/performance)

Python (pip install openpyxl):

```python
import csv, os, statistics, urllib.request
from collections import Counter
from openpyxl import load_workbook

FILE = "LCA_Disclosure_Data_FY2026_Q4.xlsx"   # newer files: https://www.dol.gov/agencies/eta/foreign-labor/performance
ROLE, CITY = "software engineer", "Seattle"   # "" means any
STATE, EMPLOYER = "", ""   # state as two letters, such as "TX"
PER_YEAR = {"Year": 1, "Month": 12, "Bi-Weekly": 26, "Week": 52, "Hour": 2080}

if not os.path.exists(FILE):   # about 80 MB, downloaded once
    urllib.request.urlretrieve("https://www.dol.gov/media/" + FILE, FILE)

table = load_workbook(FILE, read_only=True).worksheets[0].iter_rows(values_only=True)
col = {name: n for n, name in enumerate(next(table))}
rows = []
for line in table:   # reading the file takes a minute or two
    get = lambda name: str(line[col[name]] or "").strip()
    if get("CASE_STATUS") != "Certified" or get("VISA_CLASS") != "H-1B":
        continue
    if ROLE.lower() not in (get("JOB_TITLE") + " | " + get("SOC_TITLE")).lower() or EMPLOYER.lower() not in get("EMPLOYER_NAME").lower():
        continue
    if (CITY and get("WORKSITE_CITY").lower() != CITY.lower()) or (STATE and get("WORKSITE_STATE").lower() != STATE.lower()):
        continue
    wage = float(line[col["WAGE_RATE_OF_PAY_FROM"]] or 0) * PER_YEAR.get(get("WAGE_UNIT_OF_PAY"), 0)
    rows.append((get("EMPLOYER_NAME"), get("JOB_TITLE"), get("WORKSITE_CITY"), get("WORKSITE_STATE"), round(wage)))

for employer, n in Counter(r[0] for r in rows).most_common(25):
    print(n, employer)
print(len(rows), "certified H-1B filings")
```

What this does not do. It reads one quarter of H-1B filings at a time and takes a minute or two per search. Green-card (PERM) cases are in a separate file on the same page. There is no search service at the source, only these files.

Last tested: December 30, 2026.

## Ready-to-run actor input

```json
{
  "mode": "sponsor-finder",
  "maxItems": 50
}
```

## Key facts

- The backing actor reads official U.S. Department of Labor (OFLC) LCA and PERM public disclosure files, covering H-1B, H-1B1, E-3, and PERM green-card records. (Source: [Visa Sponsor Tracker on Apify](https://apify.com/constructive_calm/visa-sponsor-tracker?fpr=v77kxu))
- The Department of Labor publishes this disclosure data quarterly, and each file is cumulative for the fiscal year. (Source: [U.S. Department of Labor: OFLC performance data](https://www.dol.gov/agencies/eta/foreign-labor/performance))
- An LCA is certified by the DOL but does not approve an H-1B; the employer must still file Form I-129 with USCIS for the actual sponsorship. (Source: [USCIS: H-1B specialty occupations](https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations))
- The backing actor charges $0.005 per filing, $0.002 per employer row, $0.003 per salary percentile row and $0.015 per 10,000 DOL filings read, plus a start fee of $0.01 per GB of run memory ($0.04 at the default 4 GB). There is no free trial. (Source: [Visa Sponsor Tracker on Apify](https://apify.com/constructive_calm/visa-sponsor-tracker?fpr=v77kxu))
- The UK government publishes its own register of licensed worker sponsors. This U.S.-only actor does not cover it. (Source: [GOV.UK: Register of licensed sponsors: workers](https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers))

## FAQ

### What is an H-1B visa sponsor lookup?

An H-1B visa sponsor lookup searches public records to find U.S. employers that have filed visa sponsorship paperwork for a given job role and location. The underlying data is the Department of Labor's Labor Condition Application (LCA) and PERM disclosure files, which every sponsoring employer must file. A lookup returns the employer name, job title, offered wage, work location, and filing outcome so you can see who actually sponsors for your role.

### How does this query builder work?

You pick a mode (sponsor-finder), type a role and city, and set a maximum number of results. The page assembles a ready-to-run input config and shows a fixed example of the output shape — the fields each result will contain. It does not return live sponsor data in your browser. To get real results, you run the generated query on the backing Apify actor, which reads the DOL disclosure files at run time.

### Where does the sponsor data come from?

From the U.S. Department of Labor's Office of Foreign Labor Certification (OFLC) public disclosure files at dol.gov/agencies/eta/foreign-labor/performance. These cover Labor Condition Applications for H-1B, H-1B1, and E-3 visas, plus PERM green-card records. This is the same public dataset that third-party H-1B sites index; the actor reads it directly so you control filters and output.

### Does an LCA filing mean the H-1B was approved?

No. An LCA is a prerequisite an employer files with the Department of Labor before petitioning USCIS — it does not guarantee an H-1B was approved. The DOL reviews LCAs mainly for completeness within about seven working days. Actual H-1B approval happens later when USCIS adjudicates Form I-129. Treat LCA filing counts as evidence an employer sponsors, not proof of a granted visa.

### Is this tool free?

The query builder on this page is free to use — building a query and previewing the output shape costs nothing. The backing Apify actor that runs the query live has no free trial. It charges $0.005 per filing, $0.002 per employer row, $0.003 per salary percentile row and $0.015 per 10,000 DOL filings read, plus a start fee of $0.04 at the default 4 GB memory. Apify's free plan includes $5 of usage a month.

### Does it cover UK visa sponsors?

No. The backing actor covers U.S. visa programs only — H-1B, H-1B1, E-3, and PERM green-card sponsorship from Department of Labor data. It does not read the UK Home Office Register of Licensed Sponsors. If you need UK sponsor data, the official GOV.UK 'Register of licensed sponsors: workers' CSV is the authoritative free source to check directly.

### Can I look up the salary or prevailing wage for a role?

Yes, indirectly. Each sponsor filing in the output includes the offered (annualized) wage and the prevailing wage the employer disclosed, plus city/state. The actor also offers a salary-lookup mode that returns a full wage distribution — the p10, p25, median, p75, and p90 percentiles — for a role and location based on real filings, so you can benchmark an offer against what sponsors have actually paid.

### How current is the data?

The Department of Labor publishes new disclosure data quarterly, and each file is cumulative for the fiscal year. The actor discovers the available files at run time, so freshness tracks the DOL release schedule rather than a fixed internal cadence. Selectable fiscal years run from FY2008 onward across the H-1B/LCA and PERM programs.

### What can I do with the results?

Job seekers use sponsor lookups to target companies with a real sponsorship history before applying, and to benchmark salary offers. Recruiters and immigration teams use them to research an employer's filing patterns, approval outcomes, and worksite locations. Because the output is structured (employer, role, wage, location, outcome), you can export it and filter or join it with your own job-search or CRM data.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [Company hiring signals](https://datatooly.xyz/company-hiring-signals/)
- [H-1B salary lookup](https://datatooly.xyz/salary-benchmark-lookup/)
- [Fantasy Premier League data](https://datatooly.xyz/fpl-intelligence-tool/)
