import { hourlyPayFloor } from './payPreferences';
import { indexNowKeyResponse, runSearchPings } from './searchPings';
import { accountSession, accountStatus, closeAccountSide, signedInHome, employerAccountCookie, finishGoogleSignIn, googleSignInConfigured, hiringSession, logoutEverywhere, requestLogin, saveLastDashboard, sendLoginLink, startGoogleSignIn, verifyLogin, verifyTestCode, isTestLogin } from './accountAuth';
import { setMailingAddress, talentAlertEmail, type EmailBinding } from './email';
import { homeStats, homeStatsResponse } from './homeStats';
import { previewPublicJobs, caregiverAlertSettings, setInitialJobAlertOptIn, sendWeeklyJobDigests } from './jobAlerts';
import { handleJobAlertConfirm, handleJobAlertSignup, sendJobAlerts } from './jobAlertSignups';
import { sendSchoolPlacementInvites } from './schoolOutreach';
import { linkWorkerSignup, recordWorkerJobActivity } from './workerFunnel';
import { adminRecipients, alertNewClientErrors, monitoringReport, notAVisitor, recordClientError, recordServerError, runDailyMonitor } from './monitoring';
import { adminInbox, adminInboxUpdate, handleInboundEmail, type InboundEmailMessage } from './inboundEmail';
import { cnaClasses, gnaJobs, localArea, CITY_PAGE_MIN_JOBS, CNA_PAGE_MIN_JOBS, JOBS_PER_PAGE, STATE_PAGE_MIN_JOBS, SUPPLY_MIN_SHOWN, localCaregiverSupply, fitTitle, metroJobStats, metroJobStatsHtml, metroOfPlace, metroTotals, jobsNearTrainingProgram, stateHiringHtml, stateHiringStats, hubLocations, jobPageContext, jobPageTitle, jobPostingJsonLd, jobsHub, nationalJobsHub, payText, resolveJobsSearch, trimAtWord } from './seo';
import { directoryPath, isNationalJobsPath, jobsHubPath, parseDirectoryPath, parseJobsHubPath, slugify, usState, type UsState } from './usStates';
import { NURSE_AIDE_REGISTRIES, REGISTRIES_CHECKED, REGISTRY_PATH } from './nurseAideRegistries';
import { refreshPostedJobs, syncPostedJob } from './postedJobs';
import { agencyJobs, agencyJobsFeed, agencySuggestions, searchAgencies, startAgencyClaim, updateAgencyJob } from './agencySelfServe';
import { publicFormGuard, sendEmployerMagicLink, requestEmployerMagicLink, verifyEmployerMagicLink, startEmployerSession, employerSessionCookie, employerSession, employerOwnsWorkspace, publicConfig, contactMatches, interviewSlots, getCandidateResponse, submitCandidateResponse, bookCandidateInterview } from './serverFeatures';
import { replyYesCounts, sendReplyYesBatch, sendReplyYesTest, outreachSlice, outreachExtraToday } from './replyYesOutreach';
import { draftWaitingReplies, sendInboxDigest } from './replyDrafter';
import { adminAgencySetup, adminConversationStatus, adminConversations, adminMail, adminSaveDraft, adminSendMail } from './adminMail';
import { enrichAgencyBatch, recheckAgencyEmailBatch, scoreAgencyMatches, scoreCaregiverAgainstAgencies, getAgencyTeaser, requestAgencyClaim, getAgencyNetwork, updateAgencyHiringProfile, sendAgencyTeaserBatch, sendAgencyHiringInvites, hiringInviteCounts, sendAgencyHiringReinvites, hiringReinviteCounts, sendFacilityPilotInvites, facilityPilotCounts } from './agencyFeatures';
import { lookupCareersPagesBatch, lookupCareersPagesBoost } from './careersLookup';
import { sendFirstJobNudges } from './firstJobNudge';
import { handleApplicationFollowup, sendApplicationFollowups } from './applicationFollowup';
import { checkApplyLinksBatch } from './applyLinkCheck';
import { DIRECTORY_MIN_LISTED, LISTING_MAX_AGE_DAYS, directoryHub, directoryLocations, answerStillLooking, myPublicListing, publicCaregiverPhoto, publicCaregiverProfile, saveListingChoice, sendStillLookingEmails, wasListed, type PublicCaregiverCard } from './publicDirectory';
import { discoverAgencyJobsBatch, discoverDueAgencyJobsBatch, getPublicCaregiverJobs, getPublicCaregiverJob, normalizeTitle, normalizeExistingJobsBatch, repairJobCityBatch, repairJobPayBatch, unpublishNonJobsBatch, SUSPECT_PAY_SQL, recoverRejectedJobsBatch, retryFailedAgencyJobSourcesBatch, reconcileSharedPostingsBatch } from './jobDiscovery';
import { agencyInterestResume, getAgencyInbox, updateAgencyInterest, sendProfileFromJobPage, getInterestConfirmation, confirmInterestRequest, notifyAgenciesOfInterestsBatch } from './agencyInbox';
import { handleMcp, mcpServerCard, MCP_PATH } from './mcp';
import { ageDays, freshnessLabel, scoreCandidate, commuteRadiusMiles, serviceRadiusMiles, MAX_SERVICE_RADIUS_MILES } from './matching';
import { APPLIED_TO_EMPLOYER_SQL, alreadyApplied, appliedCaregiverIds } from './applications';
import { INVITES_PAUSED_SQL, OPEN_TO_EMPLOYER_SQL, browseLimit, inviteAllowance } from './caregiverProtection';
import { DAILY_PROFILE_VIEWS, DAILY_TALENT_SEARCHES, scrubBio } from './caregiverProtectionRules';
import { adminApplicantReactivation, adminApplicants, adminBookingLink, adminReferralReward, adminReferrers, adminScreening, workspaceApplicants, workspaceBookingLink, workspaceReferrers, workspaceScreening } from './applicantsApi';
import { applicantBookingSubmit, applicantBookingView } from './applicantBooking';
import { handleReferral } from './applicantReferrals';
import { handleStillLooking } from './applicantReactivation';
import { sendWeeklyApplicantReports } from './applicantReport';
import { DIGEST_UTC_HOUR, exportCandidatesCsv, forwardToAts, getLicenseChecks, getWorkspaceSettings, saveLicenseCheck, saveWorkspaceSettings, sendDailyDigests, sendMonthlyResults } from './settingsApi';
import { loadEmployerProfile } from './employerProfile';
import { inUs, locationMatchesZip, matchesTalentFilters, sortTalent, withinCommute, type TalentFilters } from './talentSearch';
import { boundingBox, haversineMiles, lookupZip, normalizeZip, rowGeo, stateForZip, zipGeoJoin, MAX_SEARCH_MILES } from './geo';
import { approvalFor, approveEmployer, pendingApprovalResponse } from './employerApproval';
import { hasSchedule, parseOpeningSchedule, scheduleSummary } from './schedule';
import { adminEmployers, adminFromRequest, adminFunnel, outreachStatus, recordAnalyticsEvent, requestAdminMagicLink, runAdminOutreach, adminAgencySearch, sendAdminAgencyTest, sendAdminOutreachTest } from './admin';
import { runReactivationReminders, runScheduledOutreach } from './outreach';
import { listText } from './listField';
import { distanceLabel } from './profileTags';
import { summarizeJobsBatch, type AiBinding } from './jobSummary';
import { HOURS_FILTERS, descriptionBlocks, freshnessLine, hoursFilter } from './jobFormat';
import { runDataForSeoJobs } from './dataforseo';
import { clarityInsights, pullClarityInsights } from './clarity';
import { billingStatus, createCheckout, createPortal, freeContacts, handleStripeWebhook, lockedIntroductions } from './billing';
import { sendHiringFollowups, sendRoleClosedNotices } from './employerFollowups';
import { handleUnsubscribe } from './emailPreferences';
import { HAS_INTRO_VIDEO_SQL, adminIntroVideos, employerIntroVideo, handleMyVideo, reviewIntroVideo, type StreamBinding } from './introVideo';
import { adminApplyTest, adminJobSites, continueApplyAgent, handleMyResume, runAutoApply, saveResumeFile, startApplyAgent, updateAutoApply } from './applyAgent';
import { resumeDownload } from './resumeFile';
import { bookApplyInterview, getApplyForm, handleInterviewHours, quickApply } from './quickApplyApi';
import { CHECKLIST, parseChecklist } from './checklist';
import { handleEmailTemplates } from './emailTemplates';
import { SMS_INBOUND_PATH, SMS_STATUS_PATH, adminSmsReport, adminSmsTest, handleCareJoysSmsInbound, handleCareJoysSmsStatus, responseLinkRedirect, runCareJoysSmsJobs, saveCaregiverSmsConsent } from './carejoysSms';
import { EMAIL_SUB_PREFIX, applyWithProfile, parseAvailability, availabilitySummary, auth0SubOf, availabilityByDay, bookInviteInterview, caregiverForIdentity, getCaregiverDashboard, nearbyJobsFor, respondToInvite, searchAgenciesToHide, updateCaregiverAvailability, updateHiddenAgency, updateInvitePause, updateCaregiverPreferences, updateCaregiverProfile } from './caregiverApi';
import { listPublicTrainingPrograms, publicSchoolProgram, publicTrainingOrganization, requestSchoolAccess, verifySchoolMagic, schoolDashboard, createSchoolCohort, schoolLogout } from './schoolFeatures';
// The facility pilot sends its day's batch from this hour on (13:17 UTC, 9:17 Eastern), outside the agency invite cap (Rebecca approved, 2026-10-11).
const FACILITY_PILOT_UTC_HOUR=13;
const FACILITY_PILOT_DAILY_BATCH=50;

interface D1Result<T = unknown> {
  results?: T[];
  success?: boolean;
  meta?: Record<string, unknown>;
}
interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<{ success: boolean; meta?: Record<string, unknown> }>;
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
}
interface D1Database { prepare(query: string): D1PreparedStatement; }
interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  DB?: D1Database;
  EMAIL?: EmailBinding;
  /** Postal address printed at the foot of outreach emails (US anti-spam law). Set it as a secret so deploys keep it. */
  MAILING_ADDRESS?: string;
  /** Booking page (Calendly, Cal.com…) shown after the /hire-caregivers form. Only https links are used. */
  EMPLOYER_CALL_URL?: string;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  ADMIN_EMAILS?: string;
  ADMIN_TOKEN?: string;
  ALERT_EMAILS?: string;
  OUTREACH_ENABLED?: string;
  REACTIVATION_DAILY_CAP?: string;
  REACTIVATION_REMINDER_ENABLED?: string;
  WEEKLY_DIGEST_ENABLED?: string;
  JOB_ALERTS_ENABLED?: string;
  AGENCY_TEASER_DAILY_CAP?: string;
  AGENCY_HIRING_INVITES_ENABLED?: string;
  FACILITY_PILOT_ENABLED?: string;
  AGENCY_HIRING_INVITE_DAILY_CAP?: string;
  AGENCY_OUTREACH_EXTRA?: string;
  /** 'openers' or 'all': re-send the new invite to agencies that got the old copy (Rebecca's call, 2026-10-19). Blank is off. */
  AGENCY_HIRING_REINVITE?: string;
  // "reply_yes": the plain-text note from rebecca@ replaces the styled hiring invite and its re-sends (src/replyYesOutreach.ts).
  AGENCY_OUTREACH_EMAIL?: string;
  STRIPE_SECRET_KEY?: string;
  STRIPE_PRICE_ID?: string;
  STRIPE_PRICE_ID_YEARLY?: string;
  STRIPE_PRICE_ID_OPERATED?: string;
  STRIPE_AUTOMATIC_TAX?: string;
  STRIPE_WEBHOOK_SECRET?: string;
  FREE_CONTACTS?: string;
  DATAFORSEO_LOGIN?: string;
  DATAFORSEO_PASSWORD?: string;
  CAREERS_LOOKUP_DAILY_USD?: string;
  CAREERS_LOOKUP_BOOST_USD?: string;
  FIRST_JOB_NUDGE_ENABLED?: string;
  // One-week "what happened?" question to agency and caregiver after an emailed application (src/applicationFollowup.ts).
  APPLICATION_FOLLOWUP_ENABLED?: string;
  // Job pages announced to Google (Indexing API) and IndexNow (src/searchPings.ts). GOOGLE_INDEXING_KEY is a secret in Worker settings.
  GOOGLE_INDEXING_KEY?: string;
  GOOGLE_INDEXING_DAILY_CAP?: string;
  INDEXNOW_KEY?: string;
  SEARCH_PING_STATES?: string;
  FIRST_JOB_NUDGE_SINCE?: string;
  CLARITY_PROJECT_ID?: string;
  CLARITY_API_TOKEN?: string;
  GOOGLE_SITE_VERIFICATION?: string;
  BING_SITE_VERIFICATION?: string;
  BROWSER?: unknown;
  AI?: AiBinding;
  JOB_SUMMARY_MODEL?: string;
  STREAM?: StreamBinding;
  // Twilio SMS (src/sms.ts): dormant until all three exist; sending also needs SMS_ENABLED="true".
  TWILIO_ACCOUNT_SID?: string;
  TWILIO_AUTH_TOKEN?: string;
  TWILIO_MESSAGING_SERVICE_SID?: string;
  SMS_ENABLED?: string;
  // Applies to opted-in caregivers' best new matches (src/applyAgent.ts runAutoApply). Off until Rebecca approves.
  AUTO_APPLY_ENABLED?: string;
  // Where mail to hello@ is forwarded once the Worker has recorded it (src/inboundEmail.ts). Unset: the first ADMIN_EMAILS address.
  INBOUND_FORWARD_TO?: string;
  // Suggested answers to email replies (src/replyDrafter.ts): drafts only, never sent. Claude writes them when the
  // ANTHROPIC_API_KEY secret exists, Workers AI otherwise.
  REPLY_DRAFTS_ENABLED?: string;
  REPLY_DRAFT_MODEL?: string;
  ANTHROPIC_API_KEY?: string;
  INBOX_DIGEST_ENABLED?: string;
}

/** The booking link for the /hire-caregivers confirmation, or "" when unset or not https. */
function employerCallUrl(env:Env){
  const raw=(env.EMPLOYER_CALL_URL||'').trim();
  try{return new URL(raw).protocol==='https:'?raw:''}catch{return ''}
}
function sameOriginWrite(request:Request){
  const origin=request.headers.get("origin");
  if(!origin)return true;
  try{
    const host=new URL(origin).hostname.toLowerCase();
    return host==="carejoys.com"||host==="www.carejoys.com"||host.endsWith(".workers.dev")||host==="localhost"||host==="127.0.0.1";
  }catch{return false}
}
function rejectCrossSiteWrite(request:Request){
  return sameOriginWrite(request)?null:json({ok:false,error:"Cross-site request blocked"},{status:403});
}

/** The signed-in caregiver identity: the CareJoys account session (email link or Google). */
async function caregiverAuthIdentity(request:Request,env:Env){
  const account=await accountSession(request,env);
  return account?{sub:EMAIL_SUB_PREFIX+account.email,email:account.email,emailVerified:true,name:""}:null;
}

type WorkerCtx={waitUntil(promise:Promise<unknown>):void};
/** Background work when the runtime gives us a context; awaited inline otherwise (tests, local scripts). */
async function runAfterResponse(ctx:WorkerCtx|undefined,work:Promise<unknown>){
  const guarded=work.catch(error=>console.error("background task failed",error));
  if(ctx)ctx.waitUntil(guarded);else await guarded;
}

function json(body: unknown, init: ResponseInit = {}) {
  return new Response(JSON.stringify(body), {
    ...init,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...(init.headers || {})
    }
  });
}

const SEO_ORIGIN="https://carejoys.com";
const DEFAULT_OG_IMAGE="/og/carejoys.png";
const htmlEscape=(value:unknown)=>String(value??"").replace(/[&<>"']/g,(ch)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]||ch));
const htmlEntityDecode=(value:unknown)=>String(value??"")
  .replace(/&#x([0-9a-f]+);/gi,(_,hex)=>String.fromCodePoint(parseInt(hex,16)))
  .replace(/&#(\d+);/g,(_,num)=>String.fromCodePoint(parseInt(num,10)))
  .replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&nbsp;/g," ");
const xmlEscape=(value:unknown)=>htmlEscape(value);

// Bump when the static marketing pages change so crawlers see a fresh lastmod.
const STATIC_CONTENT_UPDATED="2026-10-02";
const SITEMAP_JOBS_PER_FILE=5000;
type SitemapEntry={url:string;lastmod?:string|null};

function sitemapXml(entries:SitemapEntry[]){
  const xml=entries.map(entry=>"<url><loc>"+xmlEscape(entry.url)+"</loc>"+(entry.lastmod?"<lastmod>"+xmlEscape(String(entry.lastmod).slice(0,10))+"</lastmod>":"")+"</url>").join("");
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+xml+"</urlset>",{
    headers:{"content-type":"application/xml; charset=utf-8","cache-control":"public,max-age=900"}
  });
}

/** `/sitemap.xml` is an index; each child file covers one kind of page so job growth never pushes past the 50k-URL limit. */
async function careJoysSitemap(env:Env){
  const children=["/sitemaps/pages.xml","/sitemaps/locations.xml","/sitemaps/training.xml"];
  if(env.DB){
    const count=Number((await env.DB.prepare("SELECT COUNT(*) AS count FROM caregiver_jobs WHERE is_published=1 AND status='current'").first<{count:number}>())?.count||0);
    for(let i=1;i<=Math.max(1,Math.ceil(count/SITEMAP_JOBS_PER_FILE));i++)children.push("/sitemaps/jobs-"+i+".xml");
  }
  const xml=children.map(path=>"<sitemap><loc>"+xmlEscape(SEO_ORIGIN+path)+"</loc></sitemap>").join("");
  return new Response('<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+xml+"</sitemapindex>",{
    headers:{"content-type":"application/xml; charset=utf-8","cache-control":"public,max-age=900"}
  });
}

async function careJoysChildSitemap(env:Env,name:string){
  if(name==="pages"){
    const entries:SitemapEntry[]=[
      {url:SEO_ORIGIN+"/"},
      {url:SEO_ORIGIN+"/about"},
      {url:SEO_ORIGIN+"/pricing"},
      {url:SEO_ORIGIN+"/hire-caregivers"},
      {url:SEO_ORIGIN+"/hire-caregivers/maryland"},
      {url:SEO_ORIGIN+"/caregiver-resume"},
      {url:SEO_ORIGIN+"/resources/how-to-become-a-caregiver-in-maryland"},
      {url:SEO_ORIGIN+REGISTRY_PATH,lastmod:REGISTRIES_CHECKED},
      {url:SEO_ORIGIN+"/agent"},
      {url:SEO_ORIGIN+"/training-programs/maryland"},
      {url:SEO_ORIGIN+"/cna-classes/baltimore"},
      {url:SEO_ORIGIN+"/gna-jobs/maryland"},
      {url:SEO_ORIGIN+"/gna-jobs/maryland/baltimore"}
    ];
    return sitemapXml(entries.map(e=>({...e,lastmod:e.lastmod||STATIC_CONTENT_UPDATED})));
  }
  if(name==="locations"){
    const {states,cities,cnaStates,cnaCities}=await hubLocations(env);
    const newest=states.map(s=>s.lastmod).filter(Boolean).sort().pop()||null;
    const entries:SitemapEntry[]=[{url:SEO_ORIGIN+"/caregiver-jobs",lastmod:newest}];
    if(cnaStates.length)entries.push({url:SEO_ORIGIN+"/cna-jobs",lastmod:cnaStates.map(s=>s.lastmod).filter(Boolean).sort().pop()||null});
    for(const s of states){
      entries.push({url:SEO_ORIGIN+jobsHubPath(s.state),lastmod:s.lastmod});
      // /hire-caregivers/maryland is listed with the static pages.
      if(s.state.code!=="MD")entries.push({url:SEO_ORIGIN+"/hire-caregivers/"+s.state.slug,lastmod:s.lastmod});
    }
    for(const c of cities)entries.push({url:SEO_ORIGIN+jobsHubPath(c.state,c.slug),lastmod:c.lastmod});
    for(const s of cnaStates)entries.push({url:SEO_ORIGIN+jobsHubPath(s.state,'',true),lastmod:s.lastmod});
    for(const c of cnaCities)entries.push({url:SEO_ORIGIN+jobsHubPath(c.state,c.slug,true),lastmod:c.lastmod});
    // Public caregiver directory pages, only where enough caregivers are listed.
    const directory=await directoryLocations(env);
    if(directory.states.length)entries.push({url:SEO_ORIGIN+directoryPath()});
    for(const s of directory.states)entries.push({url:SEO_ORIGIN+directoryPath(s.state)});
    for(const c of directory.cities)entries.push({url:SEO_ORIGIN+directoryPath(c.state,c.slug)});
    return sitemapXml(entries);
  }
  if(name==="training"){
    const entries:SitemapEntry[]=[];
    if(env.DB){
      const orgs=await env.DB.prepare(`SELECT DISTINCT torg.slug,torg.updated_at
        FROM training_organizations torg
        JOIN training_programs tp ON tp.organization_id=torg.id
        WHERE torg.is_active=1 AND tp.is_active=1
          AND tp.provider_type IN ('Freestanding Program','College','High School')
        ORDER BY torg.slug`).all<{slug:string;updated_at?:string|null}>();
      for(const row of orgs.results||[])if(row.slug)entries.push({url:SEO_ORIGIN+"/training-programs/"+encodeURIComponent(row.slug),lastmod:row.updated_at||null});
    }
    return sitemapXml(entries);
  }
  const jobsPage=name.match(/^jobs-(\d+)$/);
  if(jobsPage){
    const page=Math.max(1,Number(jobsPage[1]));
    const entries:SitemapEntry[]=[];
    if(env.DB){
      const jobs=await env.DB.prepare("SELECT id,last_seen_at FROM caregiver_jobs WHERE is_published=1 AND status='current' ORDER BY id LIMIT ? OFFSET ?")
        .bind(SITEMAP_JOBS_PER_FILE,(page-1)*SITEMAP_JOBS_PER_FILE).all<{id:string;last_seen_at?:string|null}>();
      for(const row of jobs.results||[])if(row.id)entries.push({url:SEO_ORIGIN+"/jobs/"+encodeURIComponent(row.id),lastmod:row.last_seen_at||null});
    }
    return sitemapXml(entries);
  }
  return null;
}

function careJoysRobots(){
  return new Response(`User-agent: OAI-SearchBot
Allow: /
Disallow: /api/
Disallow: /app
Disallow: /hiring
Disallow: /auth
Disallow: /activate
Disallow: /respond
Disallow: /school-auth
Disallow: /school-dashboard

User-agent: GPTBot
Allow: /
Disallow: /api/
Disallow: /app
Disallow: /hiring
Disallow: /auth
Disallow: /activate
Disallow: /respond
Disallow: /school-auth
Disallow: /school-dashboard

User-agent: *
Allow: /
Disallow: /api/

Sitemap: https://carejoys.com/sitemap.xml
`,{headers:{"content-type":"text/plain; charset=utf-8","cache-control":"public,max-age=3600"}});
}

function careJoysLlms(){
  return new Response(`# CareJoys

CareJoys is a free job-matching service for caregivers, CNAs, GNAs, HHAs and PCAs in the United States. Caregivers find nearby jobs that fit their pay, shift and commute; training programs share it free with graduates; care employers pay to be introduced to caregivers who are verified and interested. It started in Maryland and now lists caregiver jobs in more states.

## What CareJoys does
- For caregivers (always free): preview nearby caregiver jobs without a resume or contact details, create one profile, get matched by pay, shift and distance, and opt in to a weekly job email. Caregivers choose which employers see their profile.
- For caregiver training programs (free): give graduates a CareJoys link to local jobs and see how many create profiles, get matched and get hired.
- For care employers (home-care agencies, assisted living, senior-care communities): CareJoys Pro works the caregiver applicants an employer already gets: each one texted right away, screened with the employer's questions, and booked onto their calendar. $99/month per location; no placement fees. Pricing: https://carejoys.com/pricing

## What CareJoys is not
- CareJoys is not a state regulator or credentialing body.
- Regulatory and training-program approval information remains attributed to the relevant state or training source.
- CareJoys is not a staffing agency; employers hire caregivers directly.
- A caregiver profile is not treated as currently available unless the caregiver verified their email and confirmed they are looking.

## Roles
CareJoys supports CNA, GNA, HHA, PCA, caregiver and related direct-care roles.

## Canonical public pages
- Home (caregiver job search): https://carejoys.com/
- Pricing for employers: https://carejoys.com/pricing
- About CareJoys: https://carejoys.com/about
- Hire caregivers in Maryland: https://carejoys.com/hire-caregivers/maryland
- Caregiver jobs (search by city, state or ZIP): https://carejoys.com/caregiver-jobs
- CNA jobs (only jobs a CNA or GNA can apply to): https://carejoys.com/cna-jobs, https://carejoys.com/cna-jobs/{state} and https://carejoys.com/cna-jobs/{state}/{city}
- Caregivers looking for work, by state and city (public profiles caregivers chose to list; first name, role, area, availability; no contact details): https://carejoys.com/caregivers/{state}/{city}
- Caregiver jobs by state and city: https://carejoys.com/caregiver-jobs/{state} and https://carejoys.com/caregiver-jobs/{state}/{city} (for example /caregiver-jobs/virginia)
- Hire caregivers by state: https://carejoys.com/hire-caregivers/{state}
- Individual caregiver jobs: https://carejoys.com/jobs/{job-id}
- Caregiver resume builder and job matching: https://carejoys.com/caregiver-resume
- How to become a caregiver in Maryland: https://carejoys.com/resources/how-to-become-a-caregiver-in-maryland
- Nurse aide (CNA) registry by state, with official lookups and phone numbers: https://carejoys.com/resources/nurse-aide-registry-by-state
- Maryland caregiver training programs: https://carejoys.com/training-programs/maryland
- Individual training organizations: https://carejoys.com/training-programs/{slug}
- Sitemap: https://carejoys.com/sitemap.xml

CareJoys distinguishes regulatory training-program data from employer hiring signals and caregiver-provided profile information.

## For AI assistants (MCP)
- MCP server (Streamable HTTP, no sign-in): https://carejoys.com/api/mcp
- Setup for Claude and ChatGPT: https://carejoys.com/agent
- Server card: https://carejoys.com/.well-known/mcp/server-card.json
- Tools: search_caregiver_jobs, get_caregiver_job, find_hiring_agencies, prepare_job_interest, confirm_job_interest, get_interest_status.
- An assistant can prepare to send a caregiver's profile to agencies, but nothing is sent until the caregiver presses Send in the confirmation email CareJoys sends them.
`,{headers:{"content-type":"text/plain; charset=utf-8","cache-control":"public,max-age=3600"}});
}

// Site-owner tags, each added only when its setting is present. Clarity skips signed-in pages
// (their robots meta is "noindex,nofollow") so dashboards, inboxes and admin are never recorded.
function siteOwnerTags(env:Env,meta:SeoMeta){
  const tags:string[]=[];
  const token=(v?:string)=>(v||"").trim().replace(/[^A-Za-z0-9_-]/g,"");
  const google=token(env.GOOGLE_SITE_VERIFICATION),bing=token(env.BING_SITE_VERIFICATION),clarity=token(env.CLARITY_PROJECT_ID);
  if(google)tags.push('<meta name="google-site-verification" content="'+google+'" />');
  if(bing)tags.push('<meta name="msvalidate.01" content="'+bing+'" />');
  if(clarity&&!/nofollow/i.test(meta.robots||""))tags.push(clarityConsentTag(clarity));
  return tags.join("");
}

// Clarity records sessions, so it loads only after the visitor taps Allow on a small banner (remembered
// in localStorage as cj-analytics). "No thanks" or a Global Privacy Control signal means it never loads.
function clarityConsentTag(id:string){
  const css='.cj-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:1000;max-width:560px;margin:0 auto;background:#fff;color:#191e49;border:1px solid #e8e6f0;border-radius:14px;box-shadow:0 8px 30px rgba(25,30,73,.16);padding:14px 16px;font:14px/1.45 Figtree,"Helvetica Neue",Arial,sans-serif;display:flex;gap:12px;align-items:center;flex-wrap:wrap}'
    +'.cj-consent p{margin:0;flex:1 1 260px}.cj-consent a{color:#9a2a77}.cj-consent div{display:flex;gap:8px}'
    +'.cj-consent button{font:inherit;font-weight:600;border-radius:999px;padding:8px 16px;cursor:pointer;border:1px solid #191e49;background:#fff;color:#191e49}.cj-consent button[data-v=yes]{background:#191e49;color:#fff}';
  const text='May CareJoys use Microsoft Clarity to see how this page is used (clicks, scrolling and pages visited)? Anything you type is hidden. <a href="/privacy-policy#analytics">Privacy Policy</a>';
  return '<style>'+css+'</style><script>(function(){var k="cj-analytics",v;try{v=localStorage.getItem(k)}catch(e){}'
    +'function load(){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","'+id+'");window.clarity("consent")}'
    +'if(v==="yes")return load();if(v==="no"||navigator.globalPrivacyControl)return;'
    +'function show(){var b=document.createElement("div");b.className="cj-consent";b.setAttribute("role","region");b.setAttribute("aria-label","Analytics choice");'
    +'b.innerHTML=\'<p>'+text+'</p><div><button type="button" data-v="no">No thanks</button><button type="button" data-v="yes">Allow</button></div>\';'
    +'b.onclick=function(e){var x=e.target&&e.target.getAttribute&&e.target.getAttribute("data-v");if(!x)return;try{localStorage.setItem(k,x)}catch(_){}b.remove();if(x==="yes")load()};document.body.appendChild(b)}'
    +'document.readyState==="loading"?document.addEventListener("DOMContentLoaded",show):show()})();</script>';
}

type SeoMeta={title:string;description:string;canonical:string;robots?:string;snapshot?:string;jsonLd?:unknown;status?:number;ogImage?:string};

async function seoAsset(request:Request,env:Env,meta:SeoMeta){
  // Error pages fetch the app shell from "/" so the status we choose is never masked by the asset layer.
  const asset=await env.ASSETS.fetch(meta.status&&meta.status>=400?new Request(new URL("/",request.url).toString(),{headers:request.headers}):request);
  const type=asset.headers.get("content-type")||"";
  if(!type.includes("text/html"))return asset;
  let body=await asset.text();
  const canonical=meta.canonical.startsWith("http")?meta.canonical:SEO_ORIGIN+meta.canonical;
  const ogImage=SEO_ORIGIN+(meta.ogImage||DEFAULT_OG_IMAGE);
  body=body.replace(/<title>[\s\S]*?<\/title>/i,"<title>"+htmlEscape(meta.title)+"</title>");
  body=body.replace(/<meta\s+name=["']description["'][^>]*>/i,'<meta name="description" content="'+htmlEscape(meta.description)+'" />');
  body=body.replace(/<link\s+rel=["']canonical["'][^>]*>/i,'<link rel="canonical" href="'+htmlEscape(canonical)+'" />');
  const extra=[
    '<meta name="robots" content="'+htmlEscape(meta.robots||"index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1")+'" />',
    '<meta property="og:site_name" content="CareJoys" />',
    '<meta property="og:title" content="'+htmlEscape(meta.title)+'" />',
    '<meta property="og:description" content="'+htmlEscape(meta.description)+'" />',
    '<meta property="og:url" content="'+htmlEscape(canonical)+'" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:image" content="'+htmlEscape(ogImage)+'" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="CareJoys: caregivers ready to work" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="twitter:image" content="'+htmlEscape(ogImage)+'" />',
    meta.jsonLd?'<script type="application/ld+json">'+JSON.stringify(meta.jsonLd).replace(/</g,"\\u003c")+"</script>":"",
    siteOwnerTags(env,meta)
  ].join("");
  body=body.replace("</head>",extra+"</head>");
  if(meta.snapshot)body=body.replace('<div id="root"></div>','<div id="root">'+meta.snapshot+"</div>");
  const headers=new Headers(asset.headers);
  headers.set("content-type","text/html; charset=utf-8");
  headers.set("cache-control",meta.status&&meta.status>=400?"public,max-age=60":"public,max-age=300");
  return new Response(body,{status:meta.status||asset.status,headers});
}

function pricingHtml(env:Env){
  const free=freeContacts(env);
  return '<h2>Pricing</h2><p>Searching and matching caregivers is free.'+(free?' Your first '+free+' caregiver contact'+(free===1?' is':'s are')+' free.':'')+' Contacting more caregivers after that needs a monthly CareJoys subscription.</p>';
}

/** One public caregiver card as HTML, for the directory and profile pages Google reads. */
function caregiverCardHtml(card:PublicCaregiverCard,link=true){
  const facts=[card.role,card.certifications.join(', '),[card.city,card.state].filter(Boolean).join(', ')+(card.zipArea?' ('+card.zipArea+')':''),
    card.payFloor?'$'+card.payFloor+'+/hr':'',card.hours.join(', ')||card.shifts,card.yearsExperience?card.yearsExperience+' years':''].filter(Boolean);
  const name=link?'<a href="/caregiver/'+encodeURIComponent(card.id)+'">'+htmlEscape(card.name)+'</a>':htmlEscape(card.name);
  return '<li>'+name+(card.verifiedEmail?' · Verified email':'')+' · '+htmlEscape(card.availability)+'<br>'+htmlEscape(facts.join(' · '))
    +(card.careSettings.length?'<br>Worked in: '+htmlEscape(card.careSettings.join(', ')):'')
    +(card.bio?'<br>'+htmlEscape(trimAtWord(card.bio,240)):'')+'</li>';
}

/** /caregivers, /caregivers/{state} and /caregivers/{state}/{city}: the public caregiver directory. */
async function directoryPage(request:Request,env:Env,url:URL,where:{state:UsState|null;citySlug:string}){
  const page=Math.max(1,Math.floor(Number(url.searchParams.get("page")||1))||1);
  const data=await directoryHub(env,{state:where.state,citySlug:where.citySlug,page});
  // A city nobody is listed in opens its state page; an unknown state is a 404 (parseDirectoryPath already rejected it).
  if(where.citySlug&&!data.city)return new Response(null,{status:302,headers:{location:directoryPath(where.state)}});
  const state=where.state;
  const place=state?(data.city?data.city+", "+state.code:state.name):"";
  const path=directoryPath(state,data.city?where.citySlug:"");
  const canonical=path+(data.page>1?"?page="+data.page:"");
  const indexable=state?data.total>=DIRECTORY_MIN_LISTED:data.states.some(s=>s.count>=DIRECTORY_MIN_LISTED);
  const cards=data.cards.map(c=>caregiverCardHtml(c)).join("");
  const cityLinks=state&&!data.city?data.cities.map(c=>'<li><a href="'+directoryPath(state,c.slug)+'">Caregivers in '+htmlEscape(c.city)+'</a> ('+c.count+')</li>').join(""):"";
  const stateLinks=!state?data.states.map(s=>'<li><a href="'+directoryPath(s.state)+'">Caregivers in '+htmlEscape(s.state.name)+'</a> ('+s.count+')</li>').join(""):"";
  const pager=data.pages>1?'<nav aria-label="Pages">'+(data.page>1?'<a href="'+path+(data.page>2?"?page="+(data.page-1):"")+'">Previous</a> ':'')+'Page '+data.page+' of '+data.pages+(data.page<data.pages?' <a href="'+path+'?page='+(data.page+1)+'">Next</a>':'')+'</nav>':'';
  const h1=state?"Caregivers looking for work in "+htmlEscape(place):"Caregivers looking for work near you";
  const crumbs='<p><a href="/">CareJoys</a> › '+(state?'<a href="/caregivers">Caregivers</a> › '+(data.city?'<a href="'+directoryPath(state)+'">'+htmlEscape(state.name)+'</a> › '+htmlEscape(data.city):htmlEscape(state.name)):'Caregivers')+'</p>';
  const countLine=state?'<p>'+(data.total?data.total+' caregiver'+(data.total===1?'':'s')+' in '+htmlEscape(place)+' listed in the last '+LISTING_MAX_AGE_DAYS+' days.':'No caregivers are listed in '+htmlEscape(place)+' yet.')+' Each one chose to be listed, verified their email and confirmed they are looking.</p>':'';
  const jobsLink=state?'<p><a href="'+jobsHubPath(state,data.city?where.citySlug:'')+'">Caregiver jobs in '+htmlEscape(place)+'</a> · <a href="/hire-caregivers'+(state.code==='MD'?'/maryland':'')+'">Hire caregivers</a></p>':'';
  return seoAsset(request,env,{
    title:fitTitle(state?(data.page>1?"Caregivers in "+place+", Page "+data.page:"CNAs & Caregivers Looking for Work in "+place):"Caregivers Looking for Work Near You"),
    description:trimAtWord((state?(data.total?data.total+" caregivers, CNAs and aides in "+place+" who are looking for work now. ":"Caregivers in "+place+" who are looking for work. "):"Browse caregivers, CNAs and home health aides who are looking for work, by state and city. ")+"Each listed caregiver verified their email and confirmed their availability in the last "+LISTING_MAX_AGE_DAYS+" days. Employers invite them free on CareJoys.",160),
    canonical,
    robots:indexable?undefined:"noindex,follow",
    ogImage:"/og/hire-caregivers.png",
    snapshot:'<main>'+crumbs+'<h1>'+h1+'</h1><p>Caregivers, CNAs, GNAs, HHAs and PCAs who chose to list their profile. Employers see a first name, role, area and availability; contact details come only after the caregiver says yes to an invitation.</p>'+countLine
      +(cards?'<ul>'+cards+'</ul>'+pager:'')
      +(cityLinks?'<h2>Caregivers by city</h2><ul>'+cityLinks+'</ul>':'')+(stateLinks?'<h2>Caregivers by state</h2><ul>'+stateLinks+'</ul>':'')
      +'<h2>Are you a caregiver?</h2><p><a href="/caregiver-jobs'+(state?'/'+state.slug:'')+'#caregiver-profile">Get listed free</a>: one profile, resume optional. You choose whether it is listed, and you can hide it any time.</p>'
      +'<h2>Hiring?</h2><p><a href="/hire-caregivers">Invite caregivers to interview</a>. Your first introductions are free; an introduction counts only when the caregiver says yes.</p>'+jobsLink+'</main>',
    jsonLd:{"@context":"https://schema.org","@graph":[
      {"@type":"CollectionPage","url":SEO_ORIGIN+canonical,"name":state?"Caregivers in "+place:"Caregivers looking for work","isPartOf":{"@id":SEO_ORIGIN+"/#website"}},
      {"@type":"BreadcrumbList","itemListElement":[
        {"@type":"ListItem","position":1,"name":"CareJoys","item":SEO_ORIGIN+"/"},
        {"@type":"ListItem","position":2,"name":"Caregivers","item":SEO_ORIGIN+"/caregivers"},
        ...(state?[{"@type":"ListItem","position":3,"name":state.name,"item":SEO_ORIGIN+directoryPath(state)}]:[]),
        ...(state&&data.city?[{"@type":"ListItem","position":4,"name":data.city,"item":SEO_ORIGIN+directoryPath(state,where.citySlug)}]:[])
      ]}
    ]}
  });
}

/** /caregiver/{id}: one listed caregiver's public card. Never indexed; a listing that ended answers 410. */
async function caregiverProfilePage(request:Request,env:Env,id:string){
  const card=await publicCaregiverProfile(env,id);
  if(!card){
    const gone=await wasListed(env,id);
    return seoAsset(request,env,{status:gone?410:404,title:(gone?"This caregiver is no longer listed":"Page not found")+" | CareJoys",description:"Browse caregivers who are looking for work now.",canonical:"/caregivers",robots:"noindex,follow",
      snapshot:'<main><h1>'+(gone?'This caregiver is no longer listed.':'Page not found')+'</h1><p><a href="/caregivers">Browse caregivers looking for work</a></p></main>'});
  }
  const state=usState(card.state);
  const place=[card.city,card.state].filter(Boolean).join(", ");
  return seoAsset(request,env,{
    title:fitTitle(card.name+": "+(card.role||"Caregiver")+" in "+place),
    description:trimAtWord(card.name+" is a "+(card.role||"caregiver")+" in "+place+" looking for work. "+card.availability+". Invite them to interview on CareJoys.",160),
    canonical:"/caregiver/"+encodeURIComponent(card.id),
    robots:"noindex,follow",
    ogImage:"/og/hire-caregivers.png",
    snapshot:'<main><p><a href="/">CareJoys</a> › <a href="/caregivers">Caregivers</a>'+(state?' › <a href="'+directoryPath(state)+'">'+htmlEscape(state.name)+'</a>'+(card.citySlug?' › <a href="'+directoryPath(state,card.citySlug)+'">'+htmlEscape(card.city)+'</a>':''):'')+'</p><h1>'+htmlEscape(card.name)+'</h1><ul>'+caregiverCardHtml(card,false)+'</ul><p><a href="/hire-caregivers">Invite to interview</a></p></main>'
  });
}

async function publicSeoPage(request:Request,url:URL,env:Env){
  if(request.method!=="GET"&&request.method!=="HEAD")return null;
  // The employer form used to open as a pop-up on the homepage; old links go to its page.
  if(url.pathname==="/"&&url.searchParams.get("hire")==="1")return Response.redirect(new URL("/hire-caregivers",url).toString(),301);
  if(url.pathname==="/"){
    // The home page is for caregivers looking for work; anyone signed in goes to their own dashboard instead.
    const home=await signedInHome(request,env);
    if(home)return new Response(null,{status:302,headers:{location:home,"cache-control":"no-store"}});
    const {states:jobStates}=await hubLocations(env);
    const jobTotal=jobStates.reduce((sum,s)=>sum+s.count,0);
    const topStates=[...jobStates].sort((a,b)=>b.count-a.count).slice(0,12);
    const stats=await homeStats(env).catch(()=>null);
    const watched=stats&&stats.employersWatched>=1000?Math.floor(stats.employersWatched/1000)+'k+ ':'';
    const homeMore='<h2>How CareJoys works for caregivers</h2><ol><li>Search caregiver, CNA, HHA and PCA jobs near your ZIP code and see pay, shifts and distance first.</li>'+
      '<li>Create one free profile with your pay, shift and commute preferences. A resume is optional.</li>'+
      '<li>Get matched to better jobs and choose which employers see your profile. Optional weekly job emails.</li></ol>'+
      (jobTotal?'<h2>Caregiver jobs by state</h2><p>'+jobTotal.toLocaleString("en-US")+' current caregiver jobs from home-care agencies and senior-care employers in '+jobStates.length+' states.</p><ul>'+
        topStates.map(s=>'<li><a href="'+jobsHubPath(s.state)+'">Caregiver jobs in '+htmlEscape(s.state.name)+'</a> ('+s.count+')</li>').join("")+'</ul>':'')+
      '<h2>For caregiver training programs</h2><p>CNA/GNA programs share CareJoys free with graduates so they can find nearby jobs. <a href="/training-programs/maryland">Find your Maryland program</a></p>'+
      '<h2>For care employers</h2><p>Home-care agencies, assisted living and senior-care communities use CareJoys to meet local caregivers who verified their email and want the work. <a href="/pricing">See how it works</a></p>';
    return seoAsset(request,env,{
      title:"CNA & Caregiver Jobs Near You, Free to Apply | CareJoys",
      description:"Be first to better-paying CNA and caregiver jobs near you. CareJoys AI checks employer job pages every week and helps you apply. Free.",
      canonical:"/",
      snapshot:'<main><h1>Match with the best CNA and caregiver jobs near you. Let AI do the legwork.</h1><p>CareJoys finds jobs from '+watched+'home-care agencies and assisted living facilities and matches you with the best ones, automatically. Preview nearby jobs before sharing contact details or uploading a resume.</p><p>Also available in <a href="/agent">Claude and ChatGPT</a>, and as a free weekly job email.</p>'+homeMore+'<p><a href="/pricing">Hire caregivers</a> · <a href="/caregiver-jobs">Caregiver jobs by city and state</a> · <a href="/training-programs/maryland">Maryland caregiver training programs</a> · <a href="/about">About CareJoys</a></p></main>',
      jsonLd:{"@context":"https://schema.org","@graph":[
        {"@type":"WebSite","@id":SEO_ORIGIN+"/#website","url":SEO_ORIGIN+"/","name":"CareJoys","publisher":{"@id":SEO_ORIGIN+"/#organization"}},
        {"@type":"Organization","@id":SEO_ORIGIN+"/#organization","name":"CareJoys","url":SEO_ORIGIN+"/","description":"A caregiver recruiting and placement network connecting home-care and senior-care employers, caregivers, and caregiver training programs.","areaServed":{"@type":"Country","name":"United States"},"knowsAbout":["caregiver recruiting","CNA hiring","GNA hiring","HHA hiring","PCA hiring","home care staffing","caregiver training program placement"]}
      ]}
    });
  }
  if(url.pathname==="/caregiver-recruiting/maryland") return Response.redirect(SEO_ORIGIN+"/hire-caregivers/maryland",301);
  if(url.pathname==="/hire-caregivers/maryland"){
    const maryland=usState("MD")!;
    return seoAsset(request,env,{
      title:"Hire CNAs, GNAs & Caregivers in Maryland | CareJoys",
      description:"Find CNAs, GNAs, HHAs, PCAs and caregivers in Maryland. CareJoys matches local candidates, confirms interest and helps move qualified caregivers to interview.",
      canonical:"/hire-caregivers/maryland",
      snapshot:'<main><h1>Hire CNAs, GNAs and caregivers in Maryland</h1><p>Find local CNAs, GNAs, HHAs, PCAs and caregivers who are actually interested in your opening.</p><p><a href="/hire-caregivers">Hire caregivers</a> · <a href="/pricing">Pricing</a></p><h2>Caregiver hiring with current interest</h2><p>CareJoys helps Maryland home-care, senior-care and direct-care employers match local candidates by role, geography, shifts, pay preferences, transportation, experience and current availability, then confirm interest before interview.</p>'+stateHiringHtml(maryland,await stateHiringStats(env,maryland))+pricingHtml(env)+'<p><a href="/caregiver-jobs/maryland">Maryland caregiver jobs</a> · <a href="/training-programs/maryland">Maryland caregiver training programs</a> · <a href="/caregiver-jobs">Caregiver jobs in other states</a></p></main>',
      jsonLd:{"@context":"https://schema.org","@graph":[
        {"@type":"WebPage","@id":SEO_ORIGIN+"/hire-caregivers/maryland#webpage","url":SEO_ORIGIN+"/hire-caregivers/maryland","name":"Hire caregivers in Maryland","isPartOf":{"@id":SEO_ORIGIN+"/#website"},"about":{"@id":SEO_ORIGIN+"/#organization"}},
        {"@type":"Service","@id":SEO_ORIGIN+"/hire-caregivers/maryland#service","name":"Hire caregivers in Maryland","provider":{"@id":SEO_ORIGIN+"/#organization"},"areaServed":{"@type":"State","name":"Maryland"},"serviceType":"Caregiver recruiting and placement","audience":{"@type":"BusinessAudience","audienceType":"Home-care, senior-care, and direct-care employers"}}
      ]}
    });
  }
  const hireMatch=url.pathname.match(/^\/hire-caregivers\/([^/]+)\/?$/);
  const hireState=hireMatch?usState(decodeURIComponent(hireMatch[1])):null;
  if(hireMatch&&hireState&&slugify(decodeURIComponent(hireMatch[1]))===hireState.slug&&hireState.code!=="MD"){
    const stats=await stateHiringStats(env,hireState);
    const {caregivers,jobs}=stats;
    const path="/hire-caregivers/"+hireState.slug;
    return seoAsset(request,env,{
      title:"Hire Caregivers in "+hireState.name+" | CareJoys",
      description:trimAtWord("Find CNAs, HHAs, PCAs and caregivers in "+hireState.name+". CareJoys matches local candidates, confirms interest and helps move qualified caregivers to interview.",160),
      canonical:path,
      robots:caregivers>=10||jobs>=STATE_PAGE_MIN_JOBS?undefined:"noindex,follow",
      ogImage:"/og/hire-caregivers.png",
      snapshot:'<main><h1>Hire caregivers in '+htmlEscape(hireState.name)+'</h1><p>Find local CNAs, HHAs, PCAs and caregivers who are actually interested in your opening.</p><p><a href="/hire-caregivers">Hire caregivers</a> · <a href="/pricing">Pricing</a></p><h2>Caregiver hiring with current interest</h2><p>CareJoys matches local candidates by role, distance, shifts, pay preferences, transportation, experience and current availability, then confirms interest before interview.</p>'+stateHiringHtml(hireState,stats)+pricingHtml(env)+'<p>'+(jobs?'<a href="'+jobsHubPath(hireState)+'">Caregiver jobs in '+htmlEscape(hireState.name)+'</a> · ':'')+'<a href="/hire-caregivers">Post your caregiver opening</a> · <a href="/caregiver-jobs">Caregiver jobs in other states</a></p></main>',
      jsonLd:{"@context":"https://schema.org","@graph":[
        {"@type":"WebPage","url":SEO_ORIGIN+path,"name":"Hire caregivers in "+hireState.name,"isPartOf":{"@id":SEO_ORIGIN+"/#website"},"about":{"@id":SEO_ORIGIN+"/#organization"}},
        {"@type":"Service","name":"Hire caregivers in "+hireState.name,"provider":{"@id":SEO_ORIGIN+"/#organization"},"areaServed":{"@type":"State","name":hireState.name},"serviceType":"Caregiver recruiting and placement"}
      ]}
    });
  }
  if(url.pathname==="/agent"){
    return seoAsset(request,env,{
      title:"CareJoys for Claude and ChatGPT | Caregiver Jobs MCP",
      description:"Connect Claude or ChatGPT to CareJoys to search current caregiver, CNA, GNA, HHA and PCA jobs and send a caregiver's profile to home-care agencies after email confirmation.",
      canonical:"/agent",
      snapshot:'<main><h1>Use CareJoys from Claude or ChatGPT</h1><p>Add the CareJoys MCP server to your AI assistant to search current caregiver jobs at home-care agencies and send your profile to the ones you pick.</p><p>Server URL: <code>https://carejoys.com/api/mcp</code></p><p>Nothing is sent to an agency until you press Send in the email CareJoys sends you.</p></main>',
      jsonLd:{"@context":"https://schema.org","@type":"WebPage","url":SEO_ORIGIN+"/agent","name":"CareJoys for Claude and ChatGPT","isPartOf":{"@id":SEO_ORIGIN+"/#website"}}
    });
  }
  if(url.pathname==="/pricing"){
    return seoAsset(request,env,{
      title:"Caregiver Applicant Follow-Up: $99/Month Per Location | CareJoys",
      description:"CareJoys works the caregiver applicants you already get: each one texted within 30 minutes, screened with your questions, and booked onto your calendar. $99/month per location, founding pilot.",
      canonical:"/pricing",
      snapshot:'<main><h1>Turn caregiver applicants into interviews.</h1><p>We work the applicants you already get from Indeed, your website and CareJoys: each one texted, screened against your questions, and booked onto your calendar. Your job ads stay yours; we don’t sell leads.</p><h2>How it works</h2><ol><li>Tell us your openings and point your applicant emails at us, or claim your agency if it is already listed.</li><li>We text every applicant from a connected source right away, ask your screening questions, and keep them warm.</li><li>Candidates who pass and want an interview land on your calendar. You hire.</li></ol><h2>Pro: $99/month per location</h2><p>One location, up to 75 applicants a month; those are applicants we work, not leads we supply. Month-to-month. Cancel anytime. No placement fees and no per-hire charges.</p><p><a href="/hire-caregivers">Get started</a> · <a href="/hire-caregivers#claim-agency">Claim your agency free</a></p></main>'
    });
  }
  if(url.pathname==="/about"){
    return seoAsset(request,env,{
      title:"About CareJoys | Free Caregiver Job Matching",
      description:"CareJoys is free job matching for caregivers, CNAs and GNAs. Training programs share it with graduates; care employers pay to meet interested local caregivers.",
      canonical:"/about",
      snapshot:'<main><h1>About CareJoys</h1><p><strong>CareJoys is a free job-matching service for caregivers, CNAs and GNAs.</strong> Caregivers find nearby jobs that fit their pay and schedule. Training programs share it free with graduates. Home-care agencies, assisted living and senior-care communities pay to be introduced to caregivers who verified their email and said they are interested.</p><h2>Who CareJoys is for</h2><ul><li>Caregivers, CNAs, GNAs, HHAs and PCAs looking for better local jobs, always free.</li><li>Caregiver training programs that want a free job resource for graduates and placement results.</li><li>Care employers hiring direct-care workers: first introductions free, then $99 a month per location, no placement fees.</li></ul><h2>What CareJoys is not</h2><p>CareJoys is not a state regulator or credentialing body. Regulatory approval, training status, employer hiring signals, and caregiver-provided information are maintained as separate sources.</p><p><a href="/caregiver-jobs">Caregiver jobs</a> · <a href="/find-caregivers">Hire caregivers</a> · <a href="/pricing">Pricing</a> · <a href="/training-programs/maryland">Maryland training programs</a> · <a href="/">CareJoys home</a></p></main>',
      jsonLd:{"@context":"https://schema.org","@type":"AboutPage","url":SEO_ORIGIN+"/about","name":"About CareJoys","about":{"@id":SEO_ORIGIN+"/#organization"},"isPartOf":{"@id":SEO_ORIGIN+"/#website"}}
    });
  }
  if(isNationalJobsPath(url.pathname)){
    // /caregiver-jobs lists every caregiver job; /cna-jobs only jobs a CNA or GNA can apply to.
    const cna=url.pathname.startsWith("/cna-jobs");
    const base=cna?"/cna-jobs":"/caregiver-jobs";
    const q=clean(url.searchParams.get("q"),120);
    if(q){
      // The search box: a state or city opens its page; a ZIP (or no match) stays here and the page lists what it can.
      const found=await resolveJobsSearch(env,cna&&!/\b[cg]nas?\b/i.test(q)?"cna "+q:q);
      if(found&&"path" in found)return Response.redirect(SEO_ORIGIN+found.path,302);
    }
    const page=Math.max(1,Math.floor(Number(url.searchParams.get("page")||1))||1);
    const role=clean(url.searchParams.get("role"),40);
    // The site filters by two roles only, caregiver and CNA, and each has its own page; old ?role= links land on one.
    if(role&&!q)return roleRedirect(role,cna?"/cna-jobs":"/caregiver-jobs","/cna-jobs");
    const filters=jobListFilters(url);
    const filtered=!!filters.hours||filters.payShown;
    const data=await nationalJobsHub(env,{page,cna,...filters});
    const canonical=base+(data.page>1&&(cna||!role)&&!q&&!filtered?"?page="+data.page:"");
    const noun=cna?"CNA jobs":"caregiver jobs";
    const Noun=cna?"CNA jobs":"Caregiver jobs";
    const itemList:any[]=[];
    const jobsHtml=data.jobs.map((job,index)=>{
      const title=normalizeTitle(job.title)||(cna?"CNA job":"Caregiver job");
      const jobUrl="/jobs/"+encodeURIComponent(String(job.id||""));
      itemList.push({"@type":"ListItem","position":(data.page-1)*JOBS_PER_PAGE+index+1,"name":title,"url":SEO_ORIGIN+jobUrl});
      const label=[job.employer_name,[job.city,job.state].filter(Boolean).join(", ")||job.zip,payText(job.pay_min,job.pay_max,job.pay_period)].filter(Boolean).join(" · ");
      return '<li><a href="'+jobUrl+'">'+htmlEscape(title)+'</a> — '+htmlEscape(label)+freshnessHtml(job)+'</li>';
    }).join("");
    const pager=data.pages>1?'<nav aria-label="Pages">'+(data.page>1?'<a href="'+base+(data.page>2?"?page="+(data.page-1):"")+'">Previous</a> ':'')+'Page '+data.page+' of '+data.pages+(data.page<data.pages?' <a href="'+base+'?page='+(data.page+1)+'">Next</a>':'')+'</nav>':'';
    const stateLinks=data.states.map(s=>'<li><a href="'+jobsHubPath(s.state,'',cna)+'">'+Noun+' in '+htmlEscape(s.state.name)+'</a> ('+s.count+')</li>').join("");
    const cityLinks=data.cities.map(c=>'<li><a href="'+jobsHubPath(c.state,c.slug,cna)+'">'+Noun+' in '+htmlEscape(c.city)+', '+c.state.code+'</a> ('+c.count+')</li>').join("");
    const sibling=cna?'<p><a href="/caregiver-jobs">All caregiver jobs, including HHA, PCA and DSP</a></p>':'<p><a href="/cna-jobs">CNA jobs only</a></p>';
    return seoAsset(request,env,{
      title:cna
        ?(data.page>1?fitTitle("CNA Jobs by City and State, Page "+data.page):"CNA Jobs Near You: Certified Nursing Assistant Jobs | CareJoys")
        :(data.page>1?fitTitle("Caregiver Jobs by State and City, Page "+data.page):"Caregiver Jobs by State and City: CNA, HHA & PCA | CareJoys"),
      description:cna
        ?trimAtWord((data.page>1?"Page "+data.page+" of "+data.pages+". ":"")+(data.total?data.total+" current CNA and GNA jobs":"CNA jobs")+(data.states.length>1?" in "+data.states.length+" states":"")+". Search by city or ZIP, create one free profile, and apply to certified nursing assistant jobs near you.",160)
        :trimAtWord((data.page>1?"Page "+data.page+" of "+data.pages+". ":"")+(data.total?data.total+" current caregiver jobs":"Caregiver jobs")+(data.states.length>1?" in "+data.states.length+" states":"")+". Search by city, state or ZIP, upload one resume, and apply to CNA, HHA, PCA, DSP and caregiver openings.",160),
      canonical,
      // Searches and role filters are views of this page, not pages of their own.
      robots:data.total>0&&(cna||!role)&&!q&&!filtered?undefined:"noindex,follow",
      ogImage:"/og/caregiver-jobs.png",
      snapshot:'<main><p><a href="/">CareJoys</a> › '+(cna?'<a href="/caregiver-jobs">Caregiver jobs</a> › CNA jobs':'Caregiver jobs')+'</p><h1>'+(cna?'CNA jobs near you':'Caregiver and CNA jobs near you')+'</h1><p>Search by city or ZIP. Create one free profile, resume optional, and CareJoys matches you with '+noun+' and employers near you.</p><form action="'+base+'" method="get"><input name="q" aria-label="City, state or ZIP" placeholder="City, state or ZIP"><button type="submit">Search jobs</button></form>'+(cityLinks?'<h2>'+Noun+' by city</h2><ul>'+cityLinks+'</ul>':'')+(stateLinks?'<h2>'+Noun+' by state</h2><ul>'+stateLinks+'</ul>':'')+'<h2>Newest '+noun+'</h2>'+jobFilterLinksHtml(base,filters)+(jobsHtml?'<p>'+data.total+' current '+(filters.hours?hoursLabel(filters.hours)+' ':'')+'opening'+(data.total===1?'':'s')+(filters.payShown?' with pay shown':'')+', verified from employer career pages and removed when the employer takes them down.</p><ul>'+jobsHtml+'</ul>'+pager:'<p>CareJoys is adding verified '+noun+' from employer career pages now. Create your free profile and we will match you as openings are confirmed.</p>')+sibling+'<p><a href="/caregiver-resume">Upload your '+(cna?'CNA':'caregiver')+' resume</a></p></main>',
      jsonLd:{"@context":"https://schema.org","@graph":[
        {"@type":"CollectionPage","url":SEO_ORIGIN+canonical,"name":Noun+" by state and city","isPartOf":{"@id":SEO_ORIGIN+"/#website"}},
        {"@type":"BreadcrumbList","itemListElement":[
          {"@type":"ListItem","position":1,"name":"CareJoys","item":SEO_ORIGIN+"/"},
          {"@type":"ListItem","position":2,"name":"Caregiver jobs","item":SEO_ORIGIN+"/caregiver-jobs"},
          ...(cna?[{"@type":"ListItem","position":3,"name":"CNA jobs","item":SEO_ORIGIN+"/cna-jobs"}]:[])
        ]},
        ...(itemList.length?[{"@type":"ItemList","name":"Newest "+noun,"itemListElement":itemList}]:[])
      ]}
    });
  }
  const directory=parseDirectoryPath(url.pathname);
  if(directory)return directoryPage(request,env,url,directory);
  const profileMatch=url.pathname.match(/^\/caregiver\/([^/]+)\/?$/);
  if(profileMatch)return caregiverProfilePage(request,env,decodeURIComponent(profileMatch[1]));
  const hub=parseJobsHubPath(url.pathname);
  if(hub){
    // /caregiver-jobs/... lists every caregiver job; /cna-jobs/... only jobs a CNA or GNA can apply to.
    const cna=hub.cna;
    const page=Math.max(1,Math.floor(Number(url.searchParams.get("page")||1))||1);
    const role=clean(url.searchParams.get("role"),40);
    if(role)return roleRedirect(role,jobsHubPath(hub.state,hub.citySlug,cna),jobsHubPath(hub.state,hub.citySlug,true));
    const filters=jobListFilters(url);
    const filtered=!!filters.hours||filters.payShown;
    const data=await jobsHub(env,{state:hub.state,citySlug:hub.citySlug,role,page,cna,...filters});
    if(hub.citySlug&&!data.city){
      // A town with caregiver jobs but no CNA jobs sends CNA searchers to its caregiver page.
      if(cna&&(await jobsHub(env,{state:hub.state,citySlug:hub.citySlug})).city)return Response.redirect(SEO_ORIGIN+jobsHubPath(hub.state,hub.citySlug),302);
      // A town with no current jobs (a linked city between postings, an old link) opens its state's page.
      return new Response(null,{status:302,headers:{location:jobsHubPath(hub.state,'',cna)}});
    }
    const isMaryland=hub.state.code==="MD";
    const metro=data.metro;
    const place=data.city?data.city+", "+hub.state.code:hub.state.name;
    const area=metro?"the "+metro.name+" area":place;
    const noun=cna?(isMaryland?"CNA and GNA jobs":"CNA jobs"):"caregiver jobs";
    const pathFor=(slug="")=>jobsHubPath(hub.state,slug,cna);
    const linkMin=cna?CNA_PAGE_MIN_JOBS:CITY_PAGE_MIN_JOBS;
    const basePath=pathFor(hub.citySlug);
    const canonical=basePath+(page>1&&!role&&!filtered?"?page="+page:"");
    const itemList:any[]=[];
    const jobsHtml=data.jobs.map((job,index)=>{
      const title=normalizeTitle(job.title)||"Caregiver job";
      const jobUrl="/jobs/"+encodeURIComponent(String(job.id||""));
      itemList.push({"@type":"ListItem","position":(data.page-1)*JOBS_PER_PAGE+index+1,"name":title,"url":SEO_ORIGIN+jobUrl});
      const label=[job.employer_name,[job.city,job.state].filter(Boolean).join(", ")||job.zip,payText(job.pay_min,job.pay_max,job.pay_period)].filter(Boolean).join(" · ");
      return '<li><a href="'+jobUrl+'">'+htmlEscape(title)+'</a> — '+htmlEscape(label)+freshnessHtml(job)+'</li>';
    }).join("");
    const pager=data.pages>1?'<nav aria-label="Pages">'+(data.page>1?'<a href="'+basePath+(data.page>2?"?page="+(data.page-1):"")+'">Previous</a> ':'')+'Page '+data.page+' of '+data.pages+(data.page<data.pages?' <a href="'+basePath+'?page='+(data.page+1)+'">Next</a>':'')+'</nav>':'';
    const cityLinks=!data.city?data.cities.filter(c=>c.count>=linkMin).slice(0,40).map(c=>'<li><a href="'+pathFor(c.slug)+'">'+(cna?'CNA':'Caregiver')+' jobs in '+htmlEscape(c.city)+'</a> ('+c.count+')</li>').join(""):"";
    // Metro pages (Baltimore, Detroit, Boston) roll up suburb jobs; suburb pages link back up to them.
    // Maryland retired the GNA title on April 1, 2026; new geriatric nursing assistants are certified CNA-I.
    const gnaNote=cna&&isMaryland?'<p>GNA (now CNA-I) openings are included.</p>':'';
    const metroIntro=metro?'<p>'+(cna?(isMaryland?'Certified and geriatric nursing assistant jobs':'Certified nursing assistant jobs'):'Caregiver, CNA'+(isMaryland?', GNA':'')+', home health aide and personal care jobs')+' across '+htmlEscape(metro.area)+(data.places.length>1?', including '+data.places.filter(p=>p.slug!==metro.slug).slice(0,6).map(p=>htmlEscape(p.city)).join(', '):'')+'.</p>':'';
    const placeLinks=metro?data.places.map(p=>'<li>'+(p.count>=linkMin&&p.slug!==metro.slug?'<a href="'+pathFor(p.slug)+'">'+htmlEscape(p.city)+'</a>':htmlEscape(p.city))+': '+p.count+' job'+(p.count===1?'':'s')+'</li>').join(""):"";
    const metroStats=metro&&!role&&data.page===1?metroJobStatsHtml(metro,await metroJobStats(env,metro,cna),cna?'CNA':'Caregiver'):"";
    const parentMetro=data.city&&!metro?metroOfPlace(hub.state.code,data.city):null;
    const parentCount=parentMetro?(await metroTotals(env,hub.state.code,cna)).find(t=>t.metro===parentMetro)?.count||0:0;
    const metroUp=parentMetro&&parentCount>=linkMin?'<p><a href="'+pathFor(parentMetro.slug)+'">See all '+parentCount+' '+noun+' in the '+htmlEscape(parentMetro.name)+' area</a></p>':"";
    // Each caregiver page links to its CNA page and back. A caregiver page whose place has a CNA page leaves "CNA" to it.
    const sibling=!role?(await jobsHub(env,{state:hub.state,citySlug:hub.citySlug,cna:!cna})).total:0;
    const hasCnaPage=!cna&&sibling>=CNA_PAGE_MIN_JOBS;
    const siblingLink=cna?(sibling?'<p><a href="'+jobsHubPath(hub.state,hub.citySlug)+'">See all '+sibling+' caregiver jobs in '+htmlEscape(area)+'</a>, including home care, HHA and PCA roles.</p>':'')
      :hasCnaPage?'<p><a href="'+jobsHubPath(hub.state,hub.citySlug,true)+'">See '+sibling+' CNA'+(isMaryland?' and GNA':'')+' jobs in '+htmlEscape(area)+'</a></p>':'';
    const resources=isMaryland?'<p><a href="/gna-jobs/maryland">GNA jobs in Maryland</a> · <a href="/cna-classes/baltimore">CNA classes in Baltimore</a> · <a href="/resources/how-to-become-a-caregiver-in-maryland">How to become a caregiver in Maryland</a> · <a href="/training-programs/maryland">Maryland caregiver training programs</a></p>':'';
    // Thin pages (no jobs, filtered views, small cities) stay out of the index but still help the people who land on them.
    const indexable=!role&&!filtered&&data.total>=(cna?CNA_PAGE_MIN_JOBS:data.city?CITY_PAGE_MIN_JOBS:STATE_PAGE_MIN_JOBS);
    const where=metro?place+" Area":place;
    const title=data.page>1?fitTitle((cna?"CNA":"Caregiver")+" Jobs in "+place+", Page "+data.page)
      :cna?fitTitle("CNA Jobs in "+where+(isMaryland?": GNA & Nursing Assistant":": Nursing Assistant"))
      :hasCnaPage?fitTitle("Caregiver Jobs in "+where+": Home Care, HHA & PCA")
      :metro?fitTitle("CNA & Caregiver Jobs in "+where):isMaryland?fitTitle("CNA, GNA & Caregiver Jobs in "+place):fitTitle("CNA & Caregiver Jobs in "+place+": HHA & PCA");
    const h1=cna?(isMaryland?'CNA and GNA jobs in ':'CNA jobs in ')+htmlEscape(area)
      :hasCnaPage?'Caregiver jobs in '+htmlEscape(area)
      :metro?'CNA and caregiver jobs in the '+htmlEscape(metro.name)+' area':(isMaryland?'CNA, GNA and caregiver jobs in ':'CNA and caregiver jobs in ')+htmlEscape(place);
    const stateCrumb=cna?'CNA jobs in '+hub.state.name:'Caregiver jobs in '+hub.state.name;
    return seoAsset(request,env,{
      title,
      description:trimAtWord((data.page>1?"Page "+data.page+" of "+data.pages+". ":"")+(data.total?data.total+" current "+(cna?noun:"caregiver and CNA jobs")+" in "+(metro?"the "+metro.name+" area ("+metro.area+")":place)+". ":(cna?"CNA":"Caregiver")+" jobs in "+place+". ")+(cna?"Create one free profile and apply to certified nursing assistant openings at home care agencies, nursing homes and assisted living.":"Upload one resume, let CareJoys build your profile, and apply to CNA, GNA, HHA, PCA, DSP and caregiver openings."),160),
      canonical,
      robots:indexable?undefined:"noindex,follow",
      ogImage:"/og/caregiver-jobs.png",
      snapshot:'<main><p><a href="/">CareJoys</a> › <a href="/caregiver-jobs">Caregiver jobs</a> › '+(data.city?'<a href="'+pathFor()+'">'+htmlEscape(cna?stateCrumb:hub.state.name)+'</a> › '+htmlEscape(data.city):htmlEscape(cna?stateCrumb:hub.state.name))+'</p><h1>'+h1+'</h1>'+metroIntro+gnaNote+metroUp+siblingLink+'<p>Create one free profile, resume optional. CareJoys matches you with '+(cna?'CNA':'caregiver')+' jobs and employers near you.</p><p><a href="/caregiver-resume">Upload your '+(cna?'CNA':'caregiver')+' resume</a></p><h2>Current '+noun+' in '+htmlEscape(area)+'</h2>'+jobFilterLinksHtml(basePath,filters)+(jobsHtml?'<p>'+data.total+' current '+(filters.hours?hoursLabel(filters.hours)+' ':'')+'opening'+(data.total===1?'':'s')+(filters.payShown?' with pay shown':'')+', verified from employer career pages and removed when the employer takes them down.</p><ul>'+jobsHtml+'</ul>'+pager:'<p>CareJoys is adding verified '+noun+' from employer career pages in '+htmlEscape(place)+' now. Create your free profile and we will match you as openings are confirmed.</p>')+metroStats+(placeLinks?'<h2>'+(cna?'CNA':'Caregiver')+' jobs by town in the '+htmlEscape(metro!.name)+' area</h2><ul>'+placeLinks+'</ul>':'')+(cityLinks?'<h2>'+(cna?'CNA':'Caregiver')+' jobs by city</h2><ul>'+cityLinks+'</ul>':'')+'<h2>One profile. Relevant jobs. Your choice.</h2><ol><li>Create your caregiver work profile once.</li><li>Keep your location, shifts, pay preferences and availability current.</li><li>Choose which relevant employer opportunities interest you.</li></ol>'+resources+'</main>',
      jsonLd:{"@context":"https://schema.org","@graph":[
        {"@type":"CollectionPage","url":SEO_ORIGIN+canonical,"name":(cna?"CNA":"Caregiver")+" jobs in "+place,"isPartOf":{"@id":SEO_ORIGIN+"/#website"}},
        {"@type":"BreadcrumbList","itemListElement":[
          {"@type":"ListItem","position":1,"name":"CareJoys","item":SEO_ORIGIN+"/"},
          {"@type":"ListItem","position":2,"name":"Caregiver jobs","item":SEO_ORIGIN+"/caregiver-jobs"},
          {"@type":"ListItem","position":3,"name":stateCrumb,"item":SEO_ORIGIN+pathFor()},
          ...(data.city?[{"@type":"ListItem","position":4,"name":(cna?"CNA":"Caregiver")+" jobs in "+place,"item":SEO_ORIGIN+basePath}]:[])
        ]},
        ...(itemList.length?[{"@type":"ItemList","name":"Current "+noun+" in "+place,"itemListElement":itemList}]:[])
      ]}
    });
  }
  const publicJobMatch=url.pathname.match(/^\/jobs\/([^/]+)$/);
  if(publicJobMatch&&env.DB){
    const id=decodeURIComponent(publicJobMatch[1]);
    const job=await env.DB.prepare("SELECT id,agency_organization_id,title,role,employer_name,city,state,zip,employment_type,pay_min,pay_max,pay_period,pay_currency,summary_text,source_url,source_provider,date_posted,valid_through,first_seen_at,last_seen_at,last_checked_at FROM caregiver_jobs WHERE id=? AND is_published=1 AND status='current' LIMIT 1").bind(id).first<Record<string,unknown>>();
    if(job){
      const title=normalizeTitle(job.title)||"Caregiver job";
      const employer=String(job.employer_name||"Care employer");
      const location=[job.city,job.state,job.zip].filter(Boolean).join(", ");
      const summary=descriptionBlocks(String(job.summary_text||""));
      const pay=payText(job.pay_min,job.pay_max,job.pay_period);
      const state=usState(String(job.state||""));
      const hubLink=state?'<a href="'+jobsHubPath(state)+'">Caregiver jobs in '+htmlEscape(state.name)+'</a>':'<a href="/caregiver-jobs">Caregiver jobs</a>';
      const context=await jobPageContext(env,job);
      const employerHtml=context.employer?'<h2>About '+htmlEscape(context.employer.name)+'</h2><p>'+htmlEscape([context.employer.providerTypes,[context.employer.city,context.employer.state].filter(Boolean).join(", ")].filter(Boolean).join(" · "))+'</p>'+(context.employer.about?'<p>'+htmlEscape(context.employer.about)+'</p>':'')+(context.employer.benefits?'<p><strong>Benefits:</strong> '+htmlEscape(context.employer.benefits)+'</p>':'')+(context.employer.otherOpenJobs?'<p>'+context.employer.otherOpenJobs+' other current opening'+(context.employer.otherOpenJobs===1?'':'s')+' at this employer on CareJoys.</p>':''):'';
      const payHtml=context.payContext?'<h2>Pay for '+htmlEscape(context.payContext.role)+' jobs in '+htmlEscape(context.payContext.state)+'</h2><p>The median advertised pay across '+context.payContext.count+' current '+htmlEscape(context.payContext.role)+' jobs in '+htmlEscape(context.payContext.state)+' is $'+context.payContext.median.toFixed(2)+'/hr'+(context.payContext.position?'; this job is '+context.payContext.position+' that median.':'.')+'</p>':'';
      const similarHtml=context.similar.length?'<h2>Similar caregiver jobs nearby</h2><ul>'+context.similar.map(j=>'<li><a href="/jobs/'+encodeURIComponent(j.id)+'">'+htmlEscape(j.title)+'</a> — '+htmlEscape([j.employerName,[j.city,j.state].filter(Boolean).join(", "),j.pay,j.distanceMiles!==null?j.distanceMiles+' mi':''].filter(Boolean).join(" · "))+'</li>').join("")+'</ul>':'';
      return seoAsset(request,env,{
        title:jobPageTitle(title,employer),
        description:trimAtWord(title+" at "+employer+(location?" in "+location:"")+(pay?", "+pay:"")+". Apply through CareJoys and reuse one caregiver profile for relevant jobs.",160),
        canonical:"/jobs/"+encodeURIComponent(id),
        ogImage:"/og/caregiver-jobs.png",
        snapshot:'<main><p><a href="/">CareJoys</a> › '+hubLink+'</p><h1>'+htmlEscape(title)+'</h1><p>'+htmlEscape(employer)+(location?" · "+htmlEscape(location):"")+(pay?" · "+htmlEscape(pay):"")+'</p><p><a href="/apply/'+encodeURIComponent(id)+'">Apply</a></p>'+(summary.lead?'<h2>About this job</h2><p>'+htmlEscape(summary.lead)+'</p>'+(summary.bullets.length?'<ul>'+summary.bullets.map(b=>'<li>'+htmlEscape(b)+'</li>').join('')+'</ul>':''):'')+payHtml+employerHtml+similarHtml+(job.source_provider==='carejoys'?'<p>Posted on CareJoys by '+htmlEscape(employer)+'.</p>':'<p>Source: <a href="'+htmlEscape(job.source_url)+'" rel="nofollow">original employer listing</a></p>')+'</main>',
        jsonLd:[
          jobPostingJsonLd(job,context.employer?{primary_website:context.employer.website}:null),
          {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
            {"@type":"ListItem","position":1,"name":"CareJoys","item":SEO_ORIGIN+"/"},
            ...(state?[{"@type":"ListItem","position":2,"name":"Caregiver jobs in "+state.name,"item":SEO_ORIGIN+jobsHubPath(state)}]:[]),
            {"@type":"ListItem","position":state?3:2,"name":title,"item":SEO_ORIGIN+"/jobs/"+encodeURIComponent(id)}
          ]}
        ]
      });
    }
    // 410 tells search engines the listing is gone for good, so it drops out of the index quickly.
    return seoAsset(request,env,{status:410,title:"Job no longer available | CareJoys",description:"This caregiver job is no longer available. Browse current caregiver jobs.",canonical:"/jobs/"+encodeURIComponent(id),robots:"noindex,follow",snapshot:'<main><h1>This job is no longer available.</h1><p><a href="/caregiver-jobs">Browse current caregiver jobs</a></p></main>'});
  }
  // Maryland landing pages for the searches myCNAjobs doesn't rank on (see the GTM plan): GNA jobs and Baltimore CNA classes.
  if(url.pathname==="/gna-jobs"||url.pathname==="/gna-jobs/")return Response.redirect(new URL("/gna-jobs/maryland",url).toString(),301);
  if(url.pathname==="/cna-classes"||url.pathname==="/cna-classes/"||url.pathname==="/cna-classes/maryland")return Response.redirect(new URL("/training-programs/maryland",url).toString(),301);
  // Same shape as the /cna-jobs/{state}/{city} pages: /gna-jobs/maryland and /gna-jobs/maryland/{city}.
  const gnaMatch=url.pathname.match(/^\/gna-jobs\/([a-z-]+)(?:\/([a-z-]+))?\/?$/);
  if(gnaMatch){
    const area=gnaMatch[1]==="maryland"&&gnaMatch[2]!=="maryland"?localArea(gnaMatch[2]||"maryland"):null;
    const gnaPath=(slug:string)=>"/gna-jobs/maryland"+(slug==="maryland"?"":"/"+slug);
    if(!area)return seoAsset(request,env,{status:404,title:"Page not found | CareJoys",description:"This page does not exist.",canonical:"/gna-jobs/maryland",robots:"noindex,follow",snapshot:'<main><h1>Page not found.</h1><p><a href="/gna-jobs/maryland">Browse GNA jobs in Maryland</a></p></main>'});
    const data=await gnaJobs(env,area);
    const where=area.slug==="maryland"?"Maryland":"the Baltimore area";
    const jobsHtml=data.jobs.map(job=>'<li><a href="/jobs/'+encodeURIComponent(String(job.id||""))+'">'+htmlEscape(normalizeTitle(job.title)||"GNA job")+'</a> — '+htmlEscape([job.employer_name,[job.city,job.state].filter(Boolean).join(", ")||job.zip,payText(job.pay_min,job.pay_max,job.pay_period)].filter(Boolean).join(" · "))+"</li>").join("");
    const other=area.slug==="maryland"?'<a href="/gna-jobs/maryland/baltimore">GNA jobs in Baltimore</a>':'<a href="/gna-jobs/maryland">GNA jobs across Maryland</a>';
    return seoAsset(request,env,{
      title:fitTitle(area.slug==="maryland"?"GNA Jobs in Maryland: Hiring Near You":"GNA Jobs in Baltimore, MD: Hiring Now"),
      description:trimAtWord((data.total?data.total+" current GNA and CNA jobs in "+where+", checked on employer career pages, with pay shown. ":"GNA and CNA jobs in "+where+". ")+"Free profile, resume optional. Only the employers you pick see it.",160),
      canonical:gnaPath(area.slug),
      snapshot:'<main><p><a href="/">CareJoys</a> › <a href="/caregiver-jobs/maryland">Maryland caregiver jobs</a> › GNA jobs</p><h1>GNA jobs in '+htmlEscape(area.slug==="maryland"?"Maryland":"Baltimore")+'</h1><p>GNA (now CNA-I) and CNA jobs in '+where+', checked on each employer\'s own careers page, with pay shown when the employer lists it. Maryland now calls this credential CNA-I, and CNA-I holders can apply to the CNA jobs below too.</p>'+
        (jobsHtml?'<h2>Current GNA and CNA jobs in '+where+'</h2><p>'+data.total+' current opening'+(data.total===1?'':'s')+(data.gna?', '+data.gna+' listed as GNA':'')+'.</p><ul>'+jobsHtml+'</ul>':'<p>CareJoys is adding GNA jobs in '+where+' now. Create your free profile and we will email you when one is confirmed.</p>')+
        '<h2>Is GNA still a Maryland certification?</h2><p>Not as a separate title. On April 1, 2026 the Maryland Board of Nursing replaced CNA/GNA with CNA-I. If you were a GNA, your certificate became CNA-I with the same number, and you can keep working in any setting, including nursing homes. Many employers still post these jobs as GNA. Check a certification with the license verification lookup on the Maryland Board of Nursing website.</p>'+
        '<h2>Get GNA jobs by email</h2><p>Create one free CareJoys profile, resume optional. CareJoys emails you new GNA jobs near you each week, and no employer sees your profile unless you pick them. No calls, no texts.</p><p><a href="/caregiver-resume">Create your free profile</a> · '+other+' · <a href="/cna-classes/baltimore">CNA and GNA classes in Baltimore</a> · <a href="/resources/how-to-become-a-caregiver-in-maryland">How to become a CNA or GNA in Maryland</a></p></main>',
      jsonLd:{"@context":"https://schema.org","@graph":[
        {"@type":"CollectionPage","url":SEO_ORIGIN+gnaPath(area.slug),"name":"GNA jobs in "+(area.slug==="maryland"?"Maryland":"Baltimore, MD"),"isPartOf":{"@id":SEO_ORIGIN+"/#website"}},
        {"@type":"BreadcrumbList","itemListElement":[
          {"@type":"ListItem","position":1,"name":"CareJoys","item":SEO_ORIGIN+"/"},
          {"@type":"ListItem","position":2,"name":"Caregiver jobs in Maryland","item":SEO_ORIGIN+"/caregiver-jobs/maryland"},
          {"@type":"ListItem","position":3,"name":"GNA jobs","item":SEO_ORIGIN+gnaPath(area.slug)}]}
      ]}
    });
  }
  if(url.pathname==="/cna-classes/baltimore"){
    const data=await cnaClasses(env,localArea("baltimore")!);
    const list=data.programs.map(p=>'<li><a href="/training-programs/'+encodeURIComponent(p.slug)+'">'+htmlEscape(p.name)+'</a>'+(p.town?' — '+htmlEscape(p.town):'')+' · '+htmlEscape(p.credentials)+"</li>").join("");
    return seoAsset(request,env,{
      title:fitTitle("CNA Classes in Baltimore, MD: GNA Training"),
      description:trimAtWord((data.programs.length?data.programs.length+" Maryland Board-approved CNA and GNA training programs in the Baltimore area. ":"CNA and GNA training programs in the Baltimore area. ")+"Compare programs, then find caregiver jobs near you after you finish.",160),
      canonical:"/cna-classes/baltimore",
      snapshot:'<main><p><a href="/">CareJoys</a> › <a href="/training-programs/maryland">Maryland training programs</a> › Baltimore</p><h1>CNA classes in Baltimore, MD</h1><p>CNA and GNA training programs with a location in Baltimore City and the surrounding counties, from the Maryland Board of Nursing list of approved programs.</p>'+
        (list?'<h2>'+data.programs.length+' CNA and GNA training programs in the Baltimore area</h2><ul>'+list+'</ul>':'<p>CareJoys is adding Baltimore training programs now. <a href="/training-programs/maryland">Browse all Maryland programs</a>.</p>')+
        '<h2>How to choose a CNA class</h2><ol><li>Confirm the program is approved by the Maryland Board of Nursing. Since April 1, 2026, new nursing assistants certify as CNA-I, which replaced CNA/GNA and covers nursing homes too.</li><li>Ask about total cost, schedule (days, evenings, weekends) and when clinical hours happen.</li><li>Ask how many graduates pass the competency exam and where they get hired.</li></ol>'+
        '<h2>After you finish</h2><p>'+(data.jobs?'There are '+data.jobs+' current caregiver jobs in the Baltimore area on CareJoys right now. ':'')+'Create a free profile, resume optional, and CareJoys emails you new jobs near you each week.</p><p><a href="/gna-jobs/maryland/baltimore">GNA jobs in Baltimore</a> · <a href="/caregiver-jobs/maryland/baltimore">All caregiver jobs in the Baltimore area</a> · <a href="/resources/how-to-become-a-caregiver-in-maryland">How to become a CNA or GNA in Maryland</a> · <a href="/training-programs/maryland">All Maryland training programs</a></p></main>',
      jsonLd:{"@context":"https://schema.org","@graph":[
        {"@type":"CollectionPage","url":SEO_ORIGIN+"/cna-classes/baltimore","name":"CNA classes in Baltimore, MD","isPartOf":{"@id":SEO_ORIGIN+"/#website"}},
        {"@type":"ItemList","itemListElement":data.programs.slice(0,50).map((p,i)=>({"@type":"ListItem","position":i+1,"name":p.name,"url":SEO_ORIGIN+"/training-programs/"+encodeURIComponent(p.slug)}))}
      ]}
    });
  }
  if(url.pathname==="/caregiver-resume"){
    return seoAsset(request,env,{
      title:"Caregiver & CNA Resume: Example and Builder | CareJoys",
      description:"Upload your caregiver resume once. CareJoys builds your profile, asks only for missing information, and matches you with relevant caregiver jobs and employers.",
      canonical:"/caregiver-resume",
      snapshot:'<main><h1>Caregiver and CNA resume: add yours, get matched to jobs near you.</h1><p>Upload your resume once. CareJoys builds your caregiver profile, asks only for anything missing, and matches you with caregiver employers and agencies.</p><h2>Caregiver resume example</h2><p><strong>Professional summary:</strong> Compassionate caregiver with experience supporting older adults with activities of daily living, mobility, meal preparation and companionship. Reliable, patient and comfortable working in private homes.</p><h2>Caregiver resume skills</h2><p>Include skills only when they are true for you: ADLs, dementia care, bathing and dressing, transfers, Hoyer lift, gait belt, vital signs, hospice, companionship, meal preparation, medication reminders, housekeeping, transportation, CPR, BLS and First Aid.</p><h2>Caregiver resume with no experience</h2><p>Do not invent paid experience. Relevant family caregiving, volunteer work, training, certifications, dependable transportation and transferable responsibilities can be included when described accurately.</p><p><a href="/caregiver-jobs">Find caregiver jobs by city and state</a> · <a href="/training-programs/maryland">Find Maryland caregiver training programs</a></p></main>',
      jsonLd:{"@context":"https://schema.org","@graph":[
        {"@type":"WebPage","url":SEO_ORIGIN+"/caregiver-resume","name":"Caregiver Resume Builder, Example and Job Matching","isPartOf":{"@id":SEO_ORIGIN+"/#website"},"about":{"@type":"Thing","name":"Caregiver resume"}},
        {"@type":"WebApplication","name":"CareJoys Caregiver Resume Builder","url":SEO_ORIGIN+"/caregiver-resume","applicationCategory":"BusinessApplication","operatingSystem":"Web","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}
      ]}
    });
  }
  if(url.pathname==="/resources/how-to-become-a-caregiver-in-maryland"){
    return seoAsset(request,env,{
      title:"How to Become a CNA or Caregiver in Maryland | CareJoys",
      description:"Learn the main paths into caregiver work in Maryland, including PCA and caregiver roles, CNA-I training, current certification rules, training programs and jobs.",
      canonical:"/resources/how-to-become-a-caregiver-in-maryland",
      snapshot:'<main><h1>How to become a CNA or caregiver in Maryland</h1><p>There is more than one path into caregiving. Personal-care and companion roles may use employer-based training, while certified nursing-assistant work follows Maryland Board of Nursing requirements.</p><h2>Do you need caregiver certification in Maryland?</h2><p>Not for every caregiver job. Maryland Residential Service Agencies may train staff directly or use approved outside trainers. Maryland changed its nursing-assistant framework effective April 1, 2026; new nursing-assistant applicants generally enter through the CNA-I pathway.</p><h2>Check a Maryland CNA or GNA certification</h2><p>Employers and caregivers can confirm a CNA or GNA certification with the license verification lookup on the Maryland Board of Nursing website.</p><p><a href="/training-programs/maryland">Find Maryland caregiver training programs</a> · <a href="/caregiver-jobs/maryland">Find caregiver jobs in Maryland</a></p></main>',
      jsonLd:{"@context":"https://schema.org","@type":"Article","headline":"How to Become a Caregiver in Maryland","mainEntityOfPage":SEO_ORIGIN+"/resources/how-to-become-a-caregiver-in-maryland","publisher":{"@id":SEO_ORIGIN+"/#organization"},"about":[{"@type":"Thing","name":"Caregiver careers in Maryland"},{"@type":"Thing","name":"CNA-I training"}]}
    });
  }
  if(url.pathname===REGISTRY_PATH){
    const rows=NURSE_AIDE_REGISTRIES.map(r=>{
      const contacts=r.also?[r,r.also]:[r];
      const cells=(f:(c:typeof contacts[number])=>string)=>'<td>'+contacts.map(f).join("<br>")+'</td>';
      return '<tr id="'+r.slug+'"><th scope="row">'+htmlEscape(r.name)+'</th>'
        +cells(c=>'<a href="'+htmlEscape(c.registryUrl)+'">'+htmlEscape(c.agency)+'</a>'+(c===r&&r.note?'<br>'+htmlEscape(r.note):''))
        +cells(c=>c.lookupUrl?'<a href="'+htmlEscape(c.lookupUrl)+'">'+htmlEscape(c.lookupLabel||'Lookup')+'</a>':'Contact the registry')
        +cells(c=>htmlEscape(c.phone||'See registry site'))+'</tr>';
    }).join("");
    return seoAsset(request,env,{
      title:"Nurse Aide (CNA) Registry by State: Lookups and Phone Numbers | CareJoys",
      description:"Official nurse aide registry for all 50 states and DC, with each state's CNA certification lookup and phone number. Check, renew or transfer a CNA certification.",
      canonical:REGISTRY_PATH,
      snapshot:'<main><h1>Nurse aide registry by state</h1><p>Every state keeps a registry of certified nurse aides. Use it to check a CNA certification, renew, update your name or address, or transfer your certification from another state. Below is the official registry for all 50 states and DC, with each state\'s online lookup and phone number. Links last checked '+REGISTRIES_CHECKED+'. CareJoys is not a registry or credentialing body; confirm requirements with the state.</p><table><thead><tr><th>State</th><th>Registry</th><th>Look up a certification</th><th>Phone</th></tr></thead><tbody>'+rows+'</tbody></table><h2>Transferring your CNA to another state</h2><p>Most states let a nurse aide who is active and in good standing on another state\'s registry apply to join theirs, often called reciprocity or endorsement. Apply to the registry in the state you are moving to. Rules, forms and fees differ by state.</p><p><a href="/caregiver-jobs">Find CNA and caregiver jobs near you</a> · <a href="/resources/how-to-become-a-caregiver-in-maryland">How to become a CNA in Maryland</a></p></main>',
      jsonLd:{"@context":"https://schema.org","@type":"WebPage","name":"Nurse aide registry by state","url":SEO_ORIGIN+REGISTRY_PATH,"dateModified":REGISTRIES_CHECKED,"isPartOf":{"@id":SEO_ORIGIN+"/#website"},"publisher":{"@id":SEO_ORIGIN+"/#organization"},"about":{"@type":"Thing","name":"Nurse aide registry"}}
    });
  }
  if(url.pathname==="/training-programs/maryland"){
    let links="";
    if(env.DB){
      const rows=await env.DB.prepare(`SELECT DISTINCT torg.canonical_name,torg.slug,torg.credential_categories
        FROM training_organizations torg
        JOIN training_programs tp ON tp.organization_id=torg.id
        WHERE torg.is_active=1 AND tp.is_active=1
          AND tp.provider_type IN ('Freestanding Program','College','High School')
        ORDER BY torg.canonical_name LIMIT 250`).all<Record<string,unknown>>();
      links=(rows.results||[]).map(r=>'<li><a href="/training-programs/'+encodeURIComponent(String(r.slug||""))+'">'+htmlEscape(r.canonical_name)+'</a> · '+htmlEscape(r.credential_categories||"CNA/GNA")+"</li>").join("");
    }
    return seoAsset(request,env,{
      title:"CNA Classes & GNA Training in Maryland | CareJoys",
      description:"Browse Maryland caregiver training programs for CNA and GNA pathways. CareJoys connects graduates with local care employers and tracks placement outcomes.",
      canonical:"/training-programs/maryland",
      snapshot:'<main><h1>CNA classes and GNA training programs in Maryland</h1><p>Browse Maryland CNA/GNA caregiver training organizations and their approved program locations. CareJoys gives participating programs tracked graduate referral links and placement outcome reporting.</p><ul>'+links+"</ul></main>",
      jsonLd:{"@context":"https://schema.org","@type":"CollectionPage","url":SEO_ORIGIN+"/training-programs/maryland","name":"Maryland caregiver training programs","isPartOf":{"@id":SEO_ORIGIN+"/#website"}}
    });
  }
  const orgMatch=url.pathname.match(/^\/training-programs\/([^/]+)$/);
  if(orgMatch&&env.DB){
    const slug=decodeURIComponent(orgMatch[1]);
    const org=await env.DB.prepare("SELECT id,canonical_name,credential_categories,location_count FROM training_organizations WHERE slug=? AND is_active=1 LIMIT 1").bind(slug).first<Record<string,unknown>>();
    if(org){
      const rows=await env.DB.prepare("SELECT program_name,provider_type,city,state,zip,current_status,program_type FROM training_programs WHERE organization_id=? AND is_active=1 ORDER BY city,program_name").bind(org.id).all<Record<string,unknown>>();
      const programs=rows.results||[];
      const locations=programs.map(r=>"<li>"+htmlEscape(r.program_name)+" — "+htmlEscape([r.city,r.state,r.zip].filter(Boolean).join(", "))+" · "+htmlEscape(r.program_type)+
        (r.provider_type?" · "+htmlEscape(r.provider_type):"")+(r.current_status?" · "+htmlEscape(r.current_status):"")+"</li>").join("");
      const name=String(org.canonical_name||"Caregiver Training Program");
      const credentials=String(org.credential_categories||"CNA/GNA");
      // Graduates' next step: the caregiver jobs open near the program right now.
      const nearby=await jobsNearTrainingProgram(env,programs.map(r=>String(r.zip||"")));
      const near=nearby.town?" near "+htmlEscape(nearby.town):"";
      const jobsHtml=nearby.total?'<h2>Caregiver jobs'+near+' for graduates</h2><p>'+nearby.total+' current caregiver job'+(nearby.total===1?' is':'s are')+' open within 15 miles of '+htmlEscape(name)+'.</p><ul>'+
        nearby.jobs.map(j=>'<li><a href="/jobs/'+encodeURIComponent(j.id)+'">'+htmlEscape(j.title)+'</a> — '+htmlEscape([j.employerName,j.city].filter(Boolean).join(", "))+(j.pay?" · "+htmlEscape(j.pay):"")+" · "+j.miles+" mi</li>").join("")+'</ul>'
        :'<h2>Caregiver jobs for graduates</h2><p>CareJoys has no current caregiver jobs listed within 15 miles of this program yet. Graduates can browse <a href="/caregiver-jobs/maryland">all Maryland caregiver jobs</a>.</p>';
      return seoAsset(request,env,{
        title:fitTitle(name+": CNA/GNA Classes"+(nearby.town?" in "+nearby.town+", MD":"")),
        description:(name+" is a Maryland caregiver training organization with "+Number(org.location_count||rows.results?.length||1)+" active program location"+(Number(org.location_count||1)===1?"":"s")+". View "+credentials+" training and CareJoys graduate placement.").slice(0,165),
        canonical:"/training-programs/"+encodeURIComponent(slug),
        snapshot:'<main><h1>'+htmlEscape(name)+"</h1><p>Maryland caregiver training program · "+htmlEscape(credentials)+'</p><h2>Program locations</h2><ul>'+locations+'</ul>'+jobsHtml+'<p>Graduates can <a href="/caregiver-resume">upload a resume to CareJoys</a> to be matched with local employers, and read <a href="/resources/how-to-become-a-caregiver-in-maryland">how to become a caregiver in Maryland</a>.</p><p><a href="/training-programs/maryland">Browse all Maryland caregiver training programs</a></p></main>',
        jsonLd:{"@context":"https://schema.org","@graph":[
          {"@type":"WebPage","url":SEO_ORIGIN+"/training-programs/"+encodeURIComponent(slug),"name":name+" caregiver training","isPartOf":{"@id":SEO_ORIGIN+"/#website"}},
          {"@type":"EducationalOrganization","name":name,"url":SEO_ORIGIN+"/training-programs/"+encodeURIComponent(slug),"areaServed":{"@type":"State","name":"Maryland"}}
        ]}
      });
    }
  }
  const employerMatch=url.pathname.match(/^\/employers\/([^/]+)$/);
  if(employerMatch&&env.DB){
    const profile=await loadEmployerProfile(env,decodeURIComponent(employerMatch[1]));
    if(profile){
      // An old link after a name change still lands on the current page.
      if(url.pathname!==profile.path)return Response.redirect(SEO_ORIGIN+profile.path,301);
      const where=[profile.city,profile.state].filter(Boolean).join(", ");
      const jobsHtml=profile.jobs.length?'<h2>Open caregiver jobs</h2><ul>'+profile.jobs.map(j=>'<li>'+(j.jobPath?'<a href="'+j.jobPath+'">'+htmlEscape(j.title)+'</a>':htmlEscape(j.title))+' — '+htmlEscape([j.city,j.state].filter(Boolean).join(", "))+(j.pay?" · "+htmlEscape(j.pay):"")+"</li>").join("")+"</ul>"
        :"<p>No open caregiver jobs right now.</p>";
      return seoAsset(request,env,{
        title:fitTitle(profile.name+(where?" in "+where:"")+": Caregiver Jobs"),
        description:(profile.about||profile.name+" is hiring caregivers"+(where?" in "+where:"")+" on CareJoys.").slice(0,165),
        canonical:profile.path,
        // Test workspaces and pages with nothing to say stay out of search results.
        robots:profile.isTest||(!profile.about&&!profile.jobs.length)?"noindex,follow":undefined,
        snapshot:'<main><h1>'+htmlEscape(profile.name)+'</h1>'+(where?'<p>'+htmlEscape(where)+'</p>':'')+(profile.about?'<h2>About</h2><p>'+htmlEscape(profile.about)+'</p>':'')+
          (profile.benefits?'<h2>Benefits</h2><p>'+htmlEscape(profile.benefits)+'</p>':'')+jobsHtml+'<p><a href="/caregiver-resume">Create a free CareJoys profile</a> to be matched with jobs like these.</p></main>',
        jsonLd:{"@context":"https://schema.org","@type":"Organization","name":profile.name,"url":SEO_ORIGIN+profile.path,
          ...(where?{"address":{"@type":"PostalAddress","addressLocality":profile.city,"addressRegion":profile.state,"addressCountry":"US"}}:{}),
          ...(profile.website?{"sameAs":[profile.website]}:{})}
      });
    }
  }
  if(url.pathname==="/privacy"||url.pathname==="/terms"){
    return Response.redirect(url.origin+(url.pathname==="/privacy"?"/privacy-policy":"/terms-of-service"),301);
  }
  if(url.pathname==="/privacy-policy"){
    return seoAsset(request,env,{title:"Privacy Policy | CareJoys",description:"CareJoys privacy policy.",canonical:"/privacy-policy",robots:"noindex,follow"});
  }
  if(url.pathname==="/terms-of-service"){
    return seoAsset(request,env,{title:"Terms of Service | CareJoys",description:"CareJoys terms of service.",canonical:"/terms-of-service",robots:"noindex,follow"});
  }
  // Renamed from /find-caregivers; old links (and their ?role=&zip= prefill) keep working.
  if(url.pathname==="/find-caregivers")return Response.redirect(new URL("/hire-caregivers"+url.search,url).toString(),301);
  if(url.pathname==="/hire-caregivers"){
    // The sign-up step after /pricing: an employer tells CareJoys about their hiring.
    return seoAsset(request,env,{title:"Hire Caregivers: Tell Us About Your Hiring | CareJoys",
      description:"Tell CareJoys about your caregiver hiring. We take over your applicant pipeline: every applicant contacted in 30 minutes, screened, and scheduled.",
      canonical:"/hire-caregivers",ogImage:"/og/hire-caregivers.png",
      snapshot:'<main><h1>Tell us about your hiring</h1><p>We’ll take over your applicant pipeline. Every applicant contacted in 30 minutes, screened, and scheduled.</p><p><a href="/pricing">Pricing</a> · <a href="/hire-caregivers/maryland#claim-agency">Claim your agency free</a> · <a href="/caregiver-jobs">Caregiver jobs</a></p></main>'});
  }
  if(url.pathname==="/login"||url.pathname==="/signup"){
    return seoAsset(request,env,{title:(url.pathname==="/login"?"Sign in":"Create your account")+" | CareJoys",description:"Sign in to CareJoys with an email link or Google.",canonical:url.pathname,robots:"noindex,follow"});
  }
  // A job's apply page (opened in a new tab from Apply with CareJoys): an app page, not one to index.
  if(url.pathname.startsWith("/apply/"))return seoAsset(request,env,{title:"Apply | CareJoys",description:"Apply to a caregiver job with your CareJoys profile.",canonical:url.pathname,robots:"noindex,nofollow"});
  // The agency workspace moved from /app to /hiring (2026-10-22); links in emails already sent keep working.
  if(url.pathname==="/app"||url.pathname.startsWith("/app/"))return Response.redirect(new URL("/hiring"+url.pathname.slice(4)+url.search,url).toString(),301);
  if(url.pathname==="/hiring"||url.pathname.startsWith("/hiring/")||url.pathname.startsWith("/auth")||url.pathname.startsWith("/activate")||url.pathname.startsWith("/respond")||url.pathname.startsWith("/agency")||url.pathname.startsWith("/school-auth")||url.pathname.startsWith("/school-dashboard")||url.pathname==="/dashboard"||url.pathname.startsWith("/dashboard/")||url.pathname==="/signin"||url.pathname==="/welcome"||url.pathname==="/add-training-program"||url.pathname.startsWith("/admin")||url.pathname.startsWith("/confirm-interest")||url.pathname.startsWith("/book/")){
    return seoAsset(request,env,{title:"CareJoys",description:"CareJoys caregiver recruiting and placement workflow.",canonical:url.pathname,robots:"noindex,nofollow"});
  }
  if(url.pathname==="/schools/maryland")return Response.redirect(SEO_ORIGIN+"/training-programs/maryland",301);
  // The caregiver dashboard moved from /me; old links and emails keep working.
  if(url.pathname==="/me"||url.pathname.startsWith("/me/"))return Response.redirect(new URL("/dashboard"+url.pathname.slice(3)+url.search,url).toString(),301);
  if(url.pathname.startsWith("/school/")||url.pathname.startsWith("/join/")){
    return seoAsset(request,env,{
      title:"CareJoys",
      description:"CareJoys caregiver placement and graduate referral network.",
      canonical:url.pathname,
      robots:"noindex,follow",
      snapshot:""
    });
  }
  return null;
}
async function readJson(request: Request) {
  try { return await request.json() as Record<string, unknown>; } catch { return null; }
}
const clean = (value: unknown, max = 500) => typeof value === "string" ? value.trim().slice(0, max) : "";
const phoneLooksValid = (value: string) => { const digits=value.replace(/\D/g,""); return digits.length===10||(digits.length===11&&digits.startsWith("1")); };
const emailLooksValid = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const rejectBot = (data: Record<string, unknown> | null) => !!clean(data?.website);
function requireFields(data: Record<string, unknown> | null, fields: string[]) {
  if (!data) return "Invalid JSON body";
  const missing = fields.filter((field) => !clean(data[field]));
  return missing.length ? `Missing required fields: ${missing.join(", ")}` : null;
}
function publicName(first: unknown, last: unknown, display: unknown) {
  const f = clean(first, 80);
  const l = clean(last, 80);
  if (f) return l ? `${f} ${l.charAt(0).toUpperCase()}.` : f;
  const d = clean(display, 120);
  const parts = d.split(/\s+/).filter(Boolean);
  return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1].charAt(0).toUpperCase()}.` : (d || "Caregiver");
}
/** Signed-in employer who may see caregiver profiles, or the 401/403 to return instead. */
async function approvedEmployer(request:Request,env:Env):Promise<Record<string,unknown>|Response>{
  const employer=await employerSession(request,env);
  if(!employer)return json({ok:false,error:"Sign in required"},{status:401});
  if(!(await approvalFor(env,String(employer.id))).approved)return pendingApprovalResponse(env,String(employer.id));
  return employer;
}
async function requireWorkspace(env: Env, id: string) {
  if (!env.DB || !id) return null;
  return env.DB.prepare("SELECT id, company_name, contact_name, email, phone, zip, roles_needed, employer_type, status, created_at FROM employer_leads WHERE id = ?").bind(id).first();
}
async function handleAgencyDemandSummary(env: Env) {
  if (!env.DB) return json({ ok:false, error:"Database not configured" }, { status:503 });
  const jurisdictions = await env.DB.prepare(`
    SELECT
      COALESCE(NULLIF(TRIM(a.jurisdiction),''),'Unknown') AS jurisdiction,
      COUNT(*) AS licensed_records,
      COUNT(DISTINCT COALESCE(NULLIF(a.organization_id,''),a.id)) AS organizations,
      SUM(CASE WHEN a.caregiver_match_eligible=1 THEN 1 ELSE 0 END) AS match_eligible_records,
      COUNT(DISTINCT CASE WHEN a.caregiver_match_eligible=1 THEN COALESCE(NULLIF(a.organization_id,''),a.id) END) AS match_eligible_organizations,
      COUNT(DISTINCT CASE WHEN ao.last_enriched_at IS NOT NULL THEN ao.id END) AS enriched_organizations,
      COUNT(DISTINCT CASE WHEN ao.current_hiring_signal='hiring_detected' THEN ao.id END) AS hiring_detected_organizations
    FROM agencies a
    LEFT JOIN agency_organizations ao ON ao.id=a.organization_id
    WHERE a.is_active=1 AND a.source LIKE 'maryland_ohcq_%'
    GROUP BY COALESCE(NULLIF(TRIM(a.jurisdiction),''),'Unknown')
    ORDER BY match_eligible_organizations DESC, organizations DESC, jurisdiction
  `).all<Record<string,unknown>>();
  const cities = await env.DB.prepare(`
    SELECT
      COALESCE(NULLIF(TRIM(a.city),''),'Unknown') AS city,
      COALESCE(NULLIF(TRIM(a.state),''),'MD') AS state,
      COUNT(DISTINCT CASE WHEN a.caregiver_match_eligible=1 THEN COALESCE(NULLIF(a.organization_id,''),a.id) END) AS match_eligible_organizations,
      COUNT(DISTINCT CASE WHEN ao.last_enriched_at IS NOT NULL THEN ao.id END) AS enriched_organizations,
      COUNT(DISTINCT CASE WHEN ao.current_hiring_signal='hiring_detected' THEN ao.id END) AS hiring_detected_organizations
    FROM agencies a
    LEFT JOIN agency_organizations ao ON ao.id=a.organization_id
    WHERE a.is_active=1 AND a.source LIKE 'maryland_ohcq_%'
    GROUP BY COALESCE(NULLIF(TRIM(a.city),''),'Unknown'), COALESCE(NULLIF(TRIM(a.state),''),'MD')
    HAVING COUNT(DISTINCT CASE WHEN a.caregiver_match_eligible=1 THEN COALESCE(NULLIF(a.organization_id,''),a.id) END) > 0
    ORDER BY match_eligible_organizations DESC, city
  `).all<Record<string,unknown>>();
  return json({
    ok:true,
    source:"CareJoys Maryland OHCQ agency network",
    generatedAt:new Date().toISOString(),
    jurisdictions:jurisdictions.results||[],
    cities:cities.results||[]
  });
}

/** Public liveness check: aggregate counts the deploy smoke test needs, nothing else. Details live at /api/admin/health. */
async function handlePublicHealth(env: Env) {
  if (!env.DB) return json({ ok:false, service:"carejoys", database:"not_configured" }, { status:503 });
  try {
    const row = await env.DB.prepare(`SELECT
      (SELECT COUNT(*) FROM (SELECT lower(trim(email)) FROM caregivers WHERE email IS NOT NULL AND trim(email)!='' GROUP BY lower(trim(email)) HAVING COUNT(*)>1)) AS duplicate_emails,
      (SELECT COUNT(*) FROM caregiver_jobs WHERE is_published=1 AND status='current') AS published_jobs,
      (SELECT COUNT(*) FROM agency_job_scan_state WHERE last_scanned_at IS NOT NULL) AS scanned_sources`).first<Record<string,unknown>>();
    return json({ ok:true, service:"carejoys", database:"ready", counts:{ duplicateCaregiverEmails:Number(row?.duplicate_emails||0), publishedCaregiverJobs:Number(row?.published_jobs||0), scannedJobSources:Number(row?.scanned_sources||0) }, timestamp:new Date().toISOString() });
  } catch {
    return json({ ok:false, service:"carejoys", database:"error" }, { status:500 });
  }
}

async function handleHealth(env: Env) {
  if (!env.DB) return json({ ok:false, service:"carejoys", database:"not_configured" }, { status:503 });
  try {
    const tables = await env.DB.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' ORDER BY name").all<{name:string}>();
    const caregiverCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM caregivers").first<{count:number}>();
    const duplicateCaregiverEmails = await env.DB.prepare("SELECT COUNT(*) AS count FROM (SELECT lower(trim(email)) AS email_key FROM caregivers WHERE email IS NOT NULL AND trim(email)!='' GROUP BY lower(trim(email)) HAVING COUNT(*)>1)").first<{count:number}>();
    const profilePhotoCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM caregiver_profile_photos").first<{count:number}>();
    const employerCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM employer_leads").first<{count:number}>();
    const schoolCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM school_leads").first<{count:number}>();
    const agencyCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM agencies WHERE is_active=1").first<{count:number}>();
    const matchableAgencyCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM agencies WHERE is_active=1 AND caregiver_match_eligible=1").first<{count:number}>();
    const agencyOrgCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM agency_organizations WHERE is_active=1").first<{count:number}>();
    const agencyMatchCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM agency_org_candidate_matches").first<{count:number}>();
    const agencyDomainCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM agency_organizations WHERE is_active=1 AND primary_domain IS NOT NULL AND primary_domain!=''").first<{count:number}>();
    const enrichedAgencyCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM agency_organizations WHERE is_active=1 AND last_enriched_at IS NOT NULL").first<{count:number}>();
    const trainingProgramCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM training_programs WHERE is_active=1").first<{count:number}>();
    const trainingOrgCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM training_organizations WHERE is_active=1").first<{count:number}>();
    const referralLinkCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM school_referral_codes WHERE status='active'").first<{count:number}>();
    const schoolOutreachCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM training_program_outreach WHERE event_type='school_intro'").first<{count:number}>();
    const claimedProgramCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM training_programs WHERE claimed_school_lead_id IS NOT NULL").first<{count:number}>();
    const caregiverJobCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM caregiver_jobs WHERE is_published=1 AND status='current'").first<{count:number}>();
    const scannedJobSourceCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM agency_job_scan_state WHERE last_scanned_at IS NOT NULL").first<{count:number}>();
    const rejectedJobCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM caregiver_jobs WHERE is_published=0 AND status='current'").first<{count:number}>();
    const missingMarylandJobCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM caregiver_jobs WHERE is_published=0 AND status='current' AND publication_reason IN ('missing_maryland_evidence','missing_state_evidence')").first<{count:number}>();
    const eligibleJobSourceCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM agency_organizations WHERE is_active=1 AND ((primary_careers_url IS NOT NULL AND primary_careers_url!='') OR (primary_website IS NOT NULL AND primary_website!='') OR (primary_domain IS NOT NULL AND primary_domain!=''))").first<{count:number}>();
    const unscannedJobSourceCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM agency_organizations ao LEFT JOIN agency_job_scan_state s ON s.organization_id=ao.id WHERE ao.is_active=1 AND ((ao.primary_careers_url IS NOT NULL AND ao.primary_careers_url!='') OR (ao.primary_website IS NOT NULL AND ao.primary_website!='') OR (ao.primary_domain IS NOT NULL AND ao.primary_domain!='')) AND s.last_scanned_at IS NULL").first<{count:number}>();
    const discoveredCareersUrlCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM agency_organizations WHERE is_active=1 AND careers_source='job_discovery' AND primary_careers_url IS NOT NULL AND primary_careers_url!=''").first<{count:number}>();
    const jobPublicationReasons = await env.DB.prepare("SELECT COALESCE(publication_reason,'legacy_unknown') AS reason,is_published,COUNT(*) AS jobs FROM caregiver_jobs WHERE status='current' GROUP BY COALESCE(publication_reason,'legacy_unknown'),is_published ORDER BY jobs DESC").all<Record<string,unknown>>();
    const jobScanRows = await env.DB.prepare(`SELECT s.source_provider,s.last_status,COUNT(*) AS sources,
        SUM(s.job_links_seen) AS job_links_seen,SUM(s.jobs_seen) AS jobs_seen,SUM(s.jobs_rejected) AS jobs_rejected,SUM(s.jobs_published) AS jobs_published
      FROM agency_job_scan_state s WHERE s.last_scanned_at IS NOT NULL
      GROUP BY s.source_provider,s.last_status ORDER BY sources DESC`).all<Record<string,unknown>>();
    const jobScanSamples = await env.DB.prepare(`SELECT ao.canonical_name,ao.primary_careers_url,s.source_provider,s.last_status,s.job_links_seen,s.jobs_seen,s.jobs_rejected,s.jobs_published,s.last_error
      FROM agency_job_scan_state s JOIN agency_organizations ao ON ao.id=s.organization_id
      WHERE s.last_scanned_at IS NOT NULL ORDER BY s.last_scanned_at DESC LIMIT 20`).all<Record<string,unknown>>();
    const jobSourceProviderCandidates = await env.DB.prepare(`SELECT provider,COUNT(*) AS sources FROM (
        SELECT CASE
          WHEN lower(primary_careers_url) LIKE '%workday%' THEN 'workday'
          WHEN lower(primary_careers_url) LIKE '%icims%' THEN 'icims'
          WHEN lower(primary_careers_url) LIKE '%paylocity%' THEN 'paylocity'
          WHEN lower(primary_careers_url) LIKE '%greenhouse%' THEN 'greenhouse'
          WHEN lower(primary_careers_url) LIKE '%lever.co%' THEN 'lever'
          WHEN lower(primary_careers_url) LIKE '%ashby%' THEN 'ashby'
          WHEN lower(primary_careers_url) LIKE '%bamboohr%' THEN 'bamboohr'
          WHEN lower(primary_careers_url) LIKE '%paycom%' THEN 'paycom'
          WHEN lower(primary_careers_url) LIKE '%ultipro%' OR lower(primary_careers_url) LIKE '%ukg%' THEN 'ukg'
          ELSE 'generic'
        END AS provider
        FROM agency_organizations
        WHERE is_active=1 AND primary_careers_url IS NOT NULL AND primary_careers_url!=''
      ) GROUP BY provider ORDER BY sources DESC`).all<Record<string,unknown>>();
    const LIVE="FROM caregiver_jobs WHERE is_published=1 AND status='current'";
    const jobQuality = await env.DB.prepare(`SELECT
        (SELECT COUNT(*) ${LIVE} AND ${SUSPECT_PAY_SQL}) AS suspect_pay_waiting_for_repair,
        (SELECT COUNT(*) ${LIVE} AND pay_min IS NULL AND pay_max IS NULL) AS no_pay,
        (SELECT COUNT(*) ${LIVE} AND COALESCE(city,'')='' AND COALESCE(zip,'')='') AS no_city_or_zip,
        (SELECT COUNT(*) ${LIVE} AND COALESCE(zip,'')!='' AND zip NOT IN (SELECT zip FROM zip_geo)) AS zip_not_mappable,
        (SELECT COUNT(*) ${LIVE} AND last_seen_at<datetime('now','-14 days')) AS not_seen_14_days,
        (SELECT COUNT(*) ${LIVE} AND valid_through IS NOT NULL AND valid_through!='' AND valid_through<date('now')) AS past_valid_through,
        (SELECT COALESCE(SUM(c-1),0) FROM (SELECT COUNT(*) AS c ${LIVE} GROUP BY agency_organization_id,lower(title),lower(COALESCE(city,'')) HAVING c>1)) AS duplicate_listings,
        (SELECT COUNT(*) ${LIVE} AND (description_text LIKE '%<p>%' OR description_text LIKE '%<br%' OR description_text LIKE '%&amp;%' OR description_text LIKE '%&#%')) AS html_in_description,
        (SELECT COUNT(*) ${LIVE} AND COALESCE(length(description_text),0)<80) AS short_description,
        (SELECT COUNT(*) ${LIVE} AND (source_url LIKE 'https://%.myworkdayjobs.com/job/%' OR source_url LIKE '%/invalid-url%')) AS broken_apply_link,
        (SELECT COUNT(*) FROM caregiver_jobs WHERE status='current' AND publication_reason='dead_apply_link') AS taken_down_dead_link,
        (SELECT COUNT(*) ${LIVE} AND (link_checked_at IS NULL OR link_checked_at<datetime('now','-7 days'))) AS link_not_checked_7_days`).first<Record<string,unknown>>();
    return json({ ok:true, service:"carejoys", database:"ready", tables:(tables.results||[]).map(r=>r.name), jobQuality, counts:{caregivers:Number(caregiverCount?.count||0), duplicateCaregiverEmails:Number(duplicateCaregiverEmails?.count||0), profilePhotos:Number(profilePhotoCount?.count||0), employers:Number(employerCount?.count||0), schools:Number(schoolCount?.count||0), agencies:Number(agencyCount?.count||0), matchableAgencies:Number(matchableAgencyCount?.count||0), agencyOrganizations:Number(agencyOrgCount?.count||0), agencyMatches:Number(agencyMatchCount?.count||0), agencyDomains:Number(agencyDomainCount?.count||0), enrichedAgencies:Number(enrichedAgencyCount?.count||0), publishedCaregiverJobs:Number(caregiverJobCount?.count||0), rejectedCaregiverJobs:Number(rejectedJobCount?.count||0), missingMarylandCaregiverJobs:Number(missingMarylandJobCount?.count||0), scannedJobSources:Number(scannedJobSourceCount?.count||0), eligibleJobSources:Number(eligibleJobSourceCount?.count||0), unscannedJobSources:Number(unscannedJobSourceCount?.count||0), discoveredCareersUrls:Number(discoveredCareersUrlCount?.count||0), trainingPrograms:Number(trainingProgramCount?.count||0), schoolReferralLinks:Number(referralLinkCount?.count||0), schoolOutreachSent:Number(schoolOutreachCount?.count||0), claimedTrainingPrograms:Number(claimedProgramCount?.count||0)}, jobScanSummary:jobScanRows.results||[], jobScanSamples:jobScanSamples.results||[], jobSourceProviderCandidates:jobSourceProviderCandidates.results||[], jobPublicationReasons:jobPublicationReasons.results||[], timestamp:new Date().toISOString() });
  } catch (error) {
    return json({ ok:false, service:"carejoys", database:"error", error:error instanceof Error?error.message:"Database check failed" }, { status:500 });
  }
}
async function handleEmployer(request: Request, env: Env) {
  if (!env.DB || !env.EMAIL) return json({ok:false,error:"CareJoys sign-in email is not configured"},{status:503});
  const data=await readJson(request);
  if (rejectBot(data)) return json({ok:true},{status:201});
  const guard=await publicFormGuard(request,env,"employer_signup",data,8,60);
  if(guard) return guard;
  const error=requireFields(data,["companyName","contactName","email","zip","rolesNeeded"]);
  if(error) return json({ok:false,error},{status:400});
  const email=clean(data!.email,320).toLowerCase();
  if(!emailLooksValid(email)) return json({ok:false,error:"Enter a valid email address"},{status:400});
  const intake:EmployerIntake={
    companyName:clean(data!.companyName,200),contactName:clean(data!.contactName,200),phone:clean(data!.phone,40),
    zip:clean(data!.zip,20),rolesNeeded:clean(data!.rolesNeeded,500),hiringNotes:clean(data!.hiringNotes,1500),shifts:clean(data!.shifts,300),schedule:clean(data!.schedule,4000),
    payMin:Math.max(0,Number(data!.payMin||0)||0)||null,payMax:Math.max(0,Number(data!.payMax||0)||0)||null,
    transportationRequired:clean(data!.transportationRequired,20)==="yes",
    employerType:employerTypeValue(data!.employerType)
  };
  const existing=await env.DB.prepare("SELECT id FROM employer_leads WHERE lower(email)=? AND status!='disabled' ORDER BY created_at DESC LIMIT 1").bind(email).first<{id:string}>();
  const state=await stateForZip(env.DB,intake.zip);
  // Few or no caregivers in this state yet: set expectations in the confirmation.
  const outOfArea=!!state&&!(await env.DB.prepare(`SELECT 1 FROM caregivers c WHERE c.state=? AND ${SEARCHABLE_CAREGIVER} LIMIT 1`).bind(state).first());
  // Already signed in with this email (e.g. setting up hiring from a dashboard): the email is proven, so open the workspace now instead of emailing a link.
  const account=await accountSession(request,env);
  if(account&&account.email===email){
    let employerId=existing?.id;
    let redirect:string|null;
    if(employerId){
      redirect=await applyPendingEmployerIntake(env,employerId,{kind:"employer_intake",...intake});
    }else{
      employerId=crypto.randomUUID();
      await env.DB.prepare("INSERT INTO employer_leads (id,company_name,contact_name,email,phone,zip,roles_needed,hiring_notes,employer_type,status) VALUES (?,?,?,?,?,?,?,?,NULLIF(?,''),'active')")
        .bind(employerId,intake.companyName,intake.contactName,email,intake.phone,intake.zip,intake.rolesNeeded,intake.hiringNotes,intake.employerType||"").run();
      redirect="/hiring?opening="+encodeURIComponent(await createIntakeOpening(env,employerId,intake))+"&match=1";
      await alertNewEmployerLead(env,email,intake);
    }
    const session=await startEmployerSession(env,employerId);
    return json({ok:true,email,outOfArea,redirect:redirect||"/hiring"},{status:201,headers:{"Set-Cookie":employerSessionCookie(session)}});
  }
  // CareJoys' own test addresses get no email: they go on to sign in with their test code.
  const testLogin=await isTestLogin(env,email);
  const codeSignIn=(next:string)=>json({ok:true,email,outOfArea,redirect:"/login?"+new URLSearchParams({email,next}).toString()},{status:201});
  if(existing){
    if(testLogin) return codeSignIn("/hiring");
    // Anyone can type an existing employer's email, so nothing changes on that account until the emailed link is clicked.
    await sendEmployerMagicLink(env,existing.id,"/hiring",{kind:"employer_intake",...intake});
    return json({ok:true,checkEmail:true,email,outOfArea},{status:201});
  }
  const id=crypto.randomUUID();
  await env.DB.prepare("INSERT INTO employer_leads (id,company_name,contact_name,email,phone,zip,roles_needed,hiring_notes,employer_type,status) VALUES (?,?,?,?,?,?,?,?,NULLIF(?,''),'active')")
    .bind(id,intake.companyName,intake.contactName,email,intake.phone,intake.zip,intake.rolesNeeded,intake.hiringNotes,intake.employerType||"").run();
  const openingId=await createIntakeOpening(env,id,intake);
  if(testLogin) return codeSignIn("/hiring?opening="+encodeURIComponent(openingId)+"&match=1");
  await alertNewEmployerLead(env,email,intake);
  await sendEmployerMagicLink(env,id,"/hiring?opening="+encodeURIComponent(openingId)+"&match=1");
  return json({ok:true,checkEmail:true,email,openingId,outOfArea},{status:201});
}

/** The hire form is the hottest lead CareJoys gets: tell the admins right away. Reply goes straight to the lead. */
async function alertNewEmployerLead(env:Env,email:string,intake:EmployerIntake){
  if(!env.EMAIL)return;
  const admins=(await adminRecipients(env).catch(()=>[] as string[])).filter(a=>a!==email);
  if(!admins.length)return;
  const pay=intake.payMin||intake.payMax?`$${intake.payMin||'?'}–$${intake.payMax||'?'}/hr`:'';
  const lines=[["Company",intake.companyName],["Contact",intake.contactName],["Email",email],["Phone",intake.phone],["ZIP",intake.zip],["Type",(intake.employerType||'').replace(/_/g,' ')],
    ["Roles",intake.rolesNeeded],["Shifts",intake.shifts],["Pay",pay],["Car needed",intake.transportationRequired?'yes':''],["Notes",intake.hiringNotes]].filter(([,v])=>v);
  const esc=(v:string)=>v.replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]!));
  await env.EMAIL.send({from:"CareJoys <hello@carejoys.com>",to:admins,replyTo:email,subject:"New hire form: "+intake.companyName,
    text:`${lines.map(([k,v])=>k+": "+v).join("\n")}\n\nReply to this email to answer them. Their account: https://carejoys.com/admin#employers`,
    html:`<p><strong>New /hire-caregivers form.</strong> Reply to this email to answer them.</p><table>${lines.map(([k,v])=>`<tr><td style="padding:2px 12px 2px 0;color:#5f5972">${k}</td><td>${esc(v)}</td></tr>`).join("")}</table><p><a href="https://carejoys.com/admin#employers">Open in admin</a></p>`
  }).catch(error=>console.error("new lead alert failed",error));
}

type EmployerIntake={companyName:string;contactName:string;phone:string;zip:string;rolesNeeded:string;hiringNotes:string;shifts:string;schedule:string;payMin:number|null;payMax:number|null;transportationRequired:boolean;employerType?:string};
const EMPLOYER_TYPES=["home_care","assisted_living","other"];
const employerTypeValue=(v:unknown)=>{const t=clean(v,40);return EMPLOYER_TYPES.includes(t)?t:""};

/** The schedule JSON to store and the shift words to show. A day-by-day schedule replaces typed shift words. */
function openingShift(scheduleValue:unknown,typedShifts:string){
  const schedule=parseOpeningSchedule(scheduleValue);
  if(!hasSchedule(schedule))return {scheduleJson:null,shifts:typedShifts};
  return {scheduleJson:JSON.stringify(schedule),shifts:scheduleSummary(schedule).slice(0,300)};
}

/** "CNA · Cockeysville": what the employer needs and where, instead of a generic "CNA opening". */
function openingName(role:string,city:string){
  return [role||"Caregiver",city].filter(Boolean).join(" · ").slice(0,200);
}

/** Creates (or refreshes, within 30 minutes) the opening an employer described in the intake form. */
async function createIntakeOpening(env:Env,employerId:string,intake:EmployerIntake){
  const primaryRole=(intake.rolesNeeded.split(/[,/;|]+/).map(v=>v.trim()).find(Boolean)||"Caregiver").slice(0,80);
  const zipInfo=await lookupZip(env.DB,intake.zip);
  const inferredState=zipInfo?.state||await stateForZip(env.DB,intake.zip);
  const inferredCity=zipInfo?.city||"";
  const opening=await env.DB!.prepare(`SELECT id FROM openings
    WHERE employer_id=? AND source='employer_intake' AND role=? AND zip=? AND status='open'
      AND datetime(created_at)>datetime('now','-30 minutes')
    ORDER BY created_at DESC LIMIT 1`).bind(employerId,primaryRole,intake.zip).first<{id:string}>();
  const openingId=opening?.id||crypto.randomUUID();
  const shift=openingShift(intake.schedule,intake.shifts);
  if(opening){
    await env.DB!.prepare("UPDATE openings SET title=?,city=COALESCE(NULLIF(?,''),city),state=?,shift_preferences=?,schedule_json=?,pay_min=?,pay_max=?,transportation_required=?,requirements=?,updated_at=CURRENT_TIMESTAMP WHERE id=?")
      .bind(openingName(primaryRole,inferredCity),inferredCity,inferredState,shift.shifts,shift.scheduleJson,intake.payMin,intake.payMax,intake.transportationRequired?1:0,intake.hiringNotes,openingId).run();
  }else{
    await env.DB!.prepare(`INSERT INTO openings
      (id,employer_id,title,role,city,state,zip,pay_min,pay_max,shift_preferences,schedule_json,transportation_required,requirements,status,source)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,'open','employer_intake')`)
      .bind(openingId,employerId,openingName(primaryRole,inferredCity),primaryRole,inferredCity,inferredState,intake.zip,intake.payMin,intake.payMax,shift.shifts,shift.scheduleJson,intake.transportationRequired?1:0,intake.hiringNotes).run();
  }
  await syncPostedJob(env.DB!,openingId);
  return openingId;
}

/** Runs when an employer clicks a link that carried a form submission: apply it now that the email is proven. */
async function applyPendingEmployerIntake(env:Env,employerId:string,raw:Record<string,unknown>){
  if(raw.kind!=="employer_intake"||!env.DB)return null;
  const intake:EmployerIntake={
    companyName:clean(raw.companyName,200),contactName:clean(raw.contactName,200),phone:clean(raw.phone,40),zip:clean(raw.zip,20),
    rolesNeeded:clean(raw.rolesNeeded,500),hiringNotes:clean(raw.hiringNotes,1500),shifts:clean(raw.shifts,300),schedule:clean(raw.schedule,4000),
    payMin:Number(raw.payMin)||null,payMax:Number(raw.payMax)||null,transportationRequired:raw.transportationRequired===true,
    employerType:employerTypeValue(raw.employerType)
  };
  if(intake.employerType)await env.DB.prepare("UPDATE employer_leads SET employer_type=? WHERE id=?").bind(intake.employerType,employerId).run();
  await env.DB.prepare("UPDATE employer_leads SET company_name=COALESCE(NULLIF(?,''),company_name),contact_name=COALESCE(NULLIF(?,''),contact_name),phone=COALESCE(NULLIF(?,''),phone),zip=COALESCE(NULLIF(?,''),zip),roles_needed=COALESCE(NULLIF(?,''),roles_needed),hiring_notes=?,status='active',updated_at=CURRENT_TIMESTAMP WHERE id=?")
    .bind(intake.companyName,intake.contactName,intake.phone,intake.zip,intake.rolesNeeded,intake.hiringNotes,employerId).run();
  const openingId=await createIntakeOpening(env,employerId,intake);
  return "/hiring?opening="+encodeURIComponent(openingId)+"&match=1";
}
async function getPublicTrainingProgram(slug:string,env:Env){
  if(!env.DB)return json({ok:false,error:"Database not configured"},{status:503});
  const row=await env.DB.prepare(`SELECT tp.program_name,tp.provider_type,tp.city,tp.state,tp.zip,tp.program_type,tp.current_status,src.slug
    FROM school_referral_codes src
    JOIN training_programs tp ON tp.id=src.training_program_id
    WHERE src.slug=? AND src.status='active' AND tp.is_active=1
    LIMIT 1`).bind(slug).first<Record<string,unknown>>();
  if(!row)return json({ok:false,error:"Training program not found"},{status:404});
  return json({ok:true,program:{
    name:row.program_name,providerType:row.provider_type,city:row.city,state:row.state,zip:row.zip,
    programType:row.program_type,slug:row.slug
  }});
}

async function issueCaregiverProfilePhotoToken(env:Env,caregiverId:string,purpose:'photo_upload'|'resume_upload'='photo_upload'){
  if(!env.DB)return null;
  const token=crypto.randomUUID()+"-"+crypto.randomUUID();
  const tokenHash=await sha256Hex(token);
  const expiresAt=new Date(Date.now()+30*60*1000).toISOString();
  await env.DB.prepare("DELETE FROM caregiver_profile_edit_tokens WHERE caregiver_id=? AND purpose=? AND used_at IS NULL").bind(caregiverId,purpose).run();
  await env.DB.prepare("INSERT INTO caregiver_profile_edit_tokens(id,caregiver_id,token_hash,purpose,expires_at) VALUES (?,?,?,?,?)")
    .bind(crypto.randomUUID(),caregiverId,tokenHash,purpose,expiresAt).run();
  return token;
}

/** The resume file right after a caregiver saves their profile, authorized by the one-time upload token. */
async function handleCaregiverResumeFile(request:Request,env:Env,caregiverId:string){
  if(!env.DB)return json({ok:false,error:"Database not configured"},{status:503});
  const token=clean(request.headers.get("x-carejoys-profile-token"),300);
  const grant=token?await env.DB.prepare("SELECT id FROM caregiver_profile_edit_tokens WHERE caregiver_id=? AND purpose='resume_upload' AND token_hash=? AND used_at IS NULL AND datetime(expires_at)>datetime('now') LIMIT 1")
    .bind(caregiverId,await sha256Hex(token)).first<{id:string}>():null;
  if(!grant)return json({ok:false,error:"Resume upload session expired."},{status:401});
  const res=await saveResumeFile(request,env,caregiverId);
  if(res.ok)await env.DB.prepare("UPDATE caregiver_profile_edit_tokens SET used_at=CURRENT_TIMESTAMP WHERE id=?").bind(grant.id).run();
  return res;
}

function validProfileImage(type:string,bytes:Uint8Array){
  if(type==="image/jpeg")return bytes.length>=3&&bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff;
  if(type==="image/png")return bytes.length>=8&&bytes[0]===0x89&&bytes[1]===0x50&&bytes[2]===0x4e&&bytes[3]===0x47;
  if(type==="image/webp")return bytes.length>=12&&String.fromCharCode(...bytes.slice(0,4))==="RIFF"&&String.fromCharCode(...bytes.slice(8,12))==="WEBP";
  return false;
}

async function handleCaregiverProfilePhoto(request:Request,env:Env,caregiverId:string){
  if(!env.DB)return json({ok:false,error:"Database not configured"},{status:503});
  if(request.method==="GET"){
    const employer=await approvedEmployer(request,env);
    if(employer instanceof Response)return employer;
    const row=await env.DB.prepare("SELECT image_blob,content_type FROM caregiver_profile_photos WHERE caregiver_id=? LIMIT 1")
      .bind(caregiverId).first<{image_blob:ArrayBuffer|number[];content_type:string}>();
    if(!row)return json({ok:false,error:"Profile photo not found"},{status:404});
    return new Response(new Uint8Array(row.image_blob),{headers:{
      "content-type":row.content_type||"image/webp",
      "cache-control":"private,max-age=300",
      "x-content-type-options":"nosniff"
    }});
  }
  if(request.method!=="POST")return json({ok:false,error:"Method not allowed"},{status:405});
  const token=clean(request.headers.get("x-carejoys-profile-token"),300);
  if(!token)return json({ok:false,error:"Profile upload session expired"},{status:401});
  const tokenHash=await sha256Hex(token);
  const grant=await env.DB.prepare("SELECT id FROM caregiver_profile_edit_tokens WHERE caregiver_id=? AND purpose='photo_upload' AND token_hash=? AND used_at IS NULL AND datetime(expires_at)>datetime('now') LIMIT 1")
    .bind(caregiverId,tokenHash).first<{id:string}>();
  if(!grant)return json({ok:false,error:"Profile upload session expired. Submit your profile again to get a new upload session."},{status:401});
  const saved=await saveCaregiverPhoto(request,env,caregiverId);
  if(saved.ok)await env.DB.prepare("UPDATE caregiver_profile_edit_tokens SET used_at=CURRENT_TIMESTAMP WHERE id=? AND used_at IS NULL").bind(grant.id).run();
  return json(saved,{status:saved.ok?200:400});
}

/** Stores an already square, resized photo (the browser crops it) for a caregiver. */
async function saveCaregiverPhoto(request:Request,env:Env,caregiverId:string):Promise<{ok:true;photoUrl:string}|{ok:false;error:string}>{
  const type=(request.headers.get("content-type")||"").split(";")[0].trim().toLowerCase();
  if(!["image/jpeg","image/png","image/webp"].includes(type))return {ok:false,error:"Use a JPG, PNG, or WebP photo."};
  const body=await request.arrayBuffer();
  if(body.byteLength<100||body.byteLength>180000)return {ok:false,error:"Profile photo must be under 180 KB after resizing."};
  const bytes=new Uint8Array(body);
  if(!validProfileImage(type,bytes))return {ok:false,error:"That file does not look like a valid image."};
  await env.DB!.prepare(`INSERT INTO caregiver_profile_photos(caregiver_id,image_blob,content_type,byte_size)
    VALUES (?,?,?,?)
    ON CONFLICT(caregiver_id) DO UPDATE SET image_blob=excluded.image_blob,content_type=excluded.content_type,byte_size=excluded.byte_size,updated_at=CURRENT_TIMESTAMP`)
    .bind(caregiverId,body,type,body.byteLength).run();
  const photoUrl="/api/caregivers/"+encodeURIComponent(caregiverId)+"/photo";
  await env.DB!.prepare("UPDATE caregivers SET profile_photo_url=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(photoUrl,caregiverId).run();
  return {ok:true,photoUrl};
}

/** The signed-in caregiver's own photo: view it, or replace it from /dashboard/profile. */
async function handleMyPhoto(request:Request,env:Env,identity:Parameters<typeof caregiverForIdentity>[1]){
  if(!identity)return json({ok:false,error:"Sign in required"},{status:401});
  if(!env.DB)return json({ok:false,error:"Database not configured"},{status:503});
  const caregiverId=await caregiverForIdentity(env,identity);
  if(!caregiverId)return json({ok:false,error:"No caregiver profile yet"},{status:404});
  if(request.method==="POST"){
    const saved=await saveCaregiverPhoto(request,env,caregiverId);
    return json(saved,{status:saved.ok?200:400});
  }
  if(request.method!=="GET")return json({ok:false,error:"Method not allowed"},{status:405});
  const row=await env.DB.prepare("SELECT image_blob,content_type FROM caregiver_profile_photos WHERE caregiver_id=? LIMIT 1")
    .bind(caregiverId).first<{image_blob:ArrayBuffer|number[];content_type:string}>();
  if(!row)return json({ok:false,error:"Profile photo not found"},{status:404});
  return new Response(new Uint8Array(row.image_blob),{headers:{"content-type":row.content_type||"image/webp","cache-control":"private,no-store","x-content-type-options":"nosniff"}});
}

async function handleCaregiver(request: Request, env: Env) {
  if (!env.DB) return json({ok:false,error:"Database not configured yet"},{status:503});
  const data=await readJson(request);
  if(rejectBot(data)) return json({ok:true},{status:201});
  const guard=await publicFormGuard(request,env,"caregiver_signup",data,10,60);
  if(guard) return guard;
  const error=requireFields(data,["firstName","lastName","email","zip","role"]);
  if(error) return json({ok:false,error},{status:400});
  const email=clean(data!.email,320).toLowerCase();
  if(!emailLooksValid(email)) return json({ok:false,error:"Enter a valid email address"},{status:400});
  const zip=clean(data!.zip,20);
  const zipInfo=await lookupZip(env.DB,zip);
  const state=zipInfo?.state||await stateForZip(env.DB,zip);
  const city=zipInfo?.city||"";
  const first=clean(data!.firstName,120);
  const last=clean(data!.lastName,120);
  const floor=hourlyPayFloor(data!.payMin??data!.desiredWage);
  if((data!.payMin!==undefined&&data!.payMin!==null&&data!.payMin!==''||!!clean(data!.desiredWage))&&floor===null)return json({ok:false,error:"Enter a minimum hourly pay between $0 and $200"},{status:400});
  const desiredWage=floor?'$'+floor+'+/hr':'';
  const initiallyExisting=await env.DB.prepare("SELECT id FROM caregivers WHERE lower(trim(email))=? LIMIT 1").bind(email).first<{id:string}>();
  // This form has no sign-in, so it may create a profile but never change one that already exists.
  if(initiallyExisting)return json({ok:false,needsVerifiedSignIn:true,error:"This email already has a CareJoys profile. Sign in at carejoys.com/login to update it."},{status:409});
  const proposedId=crypto.randomUUID();

  if(!initiallyExisting){
    await env.DB.prepare(`INSERT OR IGNORE INTO caregivers
      (id,first_name,last_name,display_name,email,phone,city,zip,state,role,shift_preferences,desired_wage,hourly_rate_min,transportation,source,work_status,last_confirmed_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,'organic','unknown',NULL)`)
      .bind(proposedId,first,last,(first+" "+last).trim(),email,clean(data!.phone,40),city||null,zip,state,clean(data!.role,80),
        clean(data!.shifts,500),desiredWage,floor||null,clean(data!.transportation,80)).run();
  }
  const canonical=await env.DB.prepare("SELECT id FROM caregivers WHERE lower(trim(email))=? LIMIT 1").bind(email).first<{id:string}>();
  const id=canonical?.id||proposedId;
  const existedBefore=!!initiallyExisting||id!==proposedId;
  await env.DB.prepare(`UPDATE caregivers SET first_name=?,last_name=?,display_name=?,phone=?,zip=?,city=COALESCE(NULLIF(?,''),city),state=CASE WHEN ?!='' THEN ? ELSE state END,
    role=?,shift_preferences=?,desired_wage=?,hourly_rate_min=?,transportation=?,
    is_active=1,updated_at=CURRENT_TIMESTAMP WHERE id=?`)
    .bind(first,last,(first+" "+last).trim(),clean(data!.phone,40),zip,city,state,state,clean(data!.role,80),
      clean(data!.shifts,500),desiredWage,floor||null,clean(data!.transportation,80),id).run();

  const referralSlug=clean(data!.referralSlug,120);
  if(referralSlug){
    let referral=await env.DB.prepare(`SELECT src.id AS referral_id,src.training_program_id,NULL AS cohort_id
      FROM school_referral_codes src
      WHERE src.slug=? AND src.status='active' LIMIT 1`).bind(referralSlug).first<{referral_id:string;training_program_id:string;cohort_id:string|null}>();
    if(!referral){
      referral=await env.DB.prepare(`SELECT src.id AS referral_id,co.training_program_id,co.id AS cohort_id
        FROM training_program_cohorts co
        LEFT JOIN school_referral_codes src ON src.training_program_id=co.training_program_id AND src.status='active'
        WHERE co.referral_code=? AND co.status='active'
        ORDER BY src.created_at LIMIT 1`).bind(referralSlug).first<{referral_id:string;training_program_id:string;cohort_id:string|null}>();
    }
    if(referral?.referral_id){
      await env.DB.prepare("INSERT OR IGNORE INTO caregiver_referrals(id,caregiver_id,school_referral_code_id,source) VALUES (?,?,?,'school_referral')")
        .bind(crypto.randomUUID(),id,referral.referral_id).run();
      await env.DB.prepare("UPDATE caregivers SET source_training_program_id=?,source_training_cohort_id=?,source_referral_code=?,updated_at=CURRENT_TIMESTAMP WHERE id=?")
        .bind(referral.training_program_id,referral.cohort_id||null,referralSlug,id).run();
    }
  }

  await setInitialJobAlertOptIn(env,id,data!.jobAlertsEmailOptIn);
  // Text opt-in from the signup checkbox; unticked changes nothing here.
  await saveCaregiverSmsConsent(env,request,{caregiverId:id,consent:data!.smsConsent?true:undefined,source:"caregiver_signup"});
  // "List my profile" from the signup form: a stated yes or no is kept; a form without the box leaves it as it was.
  if(typeof data!.publicListing==="boolean")await saveListingChoice(env,id,{listed:data!.publicListing},"caregiver_signup");
  if(!existedBefore)await linkWorkerSignup(env,id,data!.funnelVisitorId);
  const agencyResult=await scoreCaregiverAgainstAgencies(env,id);
  const caregiver=await env.DB.prepare("SELECT * FROM caregivers WHERE id=? LIMIT 1").bind(id).first<Record<string,unknown>>();
  const openingMatches=caregiver?await matchCaregiverToOpenings(env,id,"caregiver_signup"):0;
  const relevant=await env.DB.prepare("SELECT COUNT(*) AS count FROM agency_org_candidate_matches WHERE caregiver_id=? AND fit_score>=40")
    .bind(id).first<{count:number}>();
  const profilePhotoToken=await issueCaregiverProfilePhotoToken(env,id);
  return json({
    ok:true,id,
    matchedOrganizations:Number(relevant?.count||agencyResult.scored||0),
    matchedOpenings:openingMatches,
    marylandMatching:state==="MD",
    existing:existedBefore,
    profilePhotoToken,
    profilePhotoUrl:clean(caregiver?.profile_photo_url,500)||null
  },{status:existedBefore?200:201});
}

async function handleCaregiverResume(request:Request,env:Env,ctx?:WorkerCtx){
  if(!env.DB)return json({ok:false,error:"Database not configured yet"},{status:503});
  const data=await readJson(request);
  if(rejectBot(data))return json({ok:true},{status:201});
  // Sign-in is optional for a new profile; it is only required to change a profile that already exists (below).
  const authIdentity=await caregiverAuthIdentity(request,env);
  const guard=await publicFormGuard(request,env,"caregiver_resume",data,8,60,!!authIdentity);
  if(guard)return guard;
  const error=requireFields(data,["firstName","lastName","email","zip","role"]);
  if(error)return json({ok:false,error},{status:400});

  const email=(authIdentity?.email||clean(data!.email,320)).toLowerCase();
  if(!emailLooksValid(email))return json({ok:false,error:"Enter a valid email address"},{status:400});
  const zip=clean(data!.zip,10);
  if(!/^\d{5}$/.test(zip))return json({ok:false,error:"Enter a valid 5-digit ZIP code"},{status:400});
  const state=(clean(data!.state,2).toUpperCase()||await stateForZip(env.DB,zip)||"").slice(0,2);
  if(!/^[A-Z]{2}$/.test(state))return json({ok:false,error:"Enter a valid two-letter state"},{status:400});

  const zipCity=(await lookupZip(env.DB,zip))?.city||null;
  const auth0Sub=auth0SubOf(authIdentity);
  const authExisting=auth0Sub
    ?await env.DB.prepare("SELECT id FROM caregivers WHERE auth0_sub=? LIMIT 1").bind(auth0Sub).first<{id:string}>()
    :null;
  const emailExisting=await env.DB.prepare("SELECT id FROM caregivers WHERE lower(trim(email))=? LIMIT 1").bind(email).first<{id:string}>();
  const initiallyExisting=authExisting||emailExisting;
  // An email match alone proves nothing: only the profile's own login, or a login whose email Auth0 verified, may change it.
  if(emailExisting&&!authExisting&&!authIdentity?.emailVerified){
    return json({ok:false,needsVerifiedSignIn:true,error:"This email already has a CareJoys profile. Sign in with Google or a verified email to update it."},{status:409});
  }
  const proposedId=initiallyExisting?.id||crypto.randomUUID();
  // Only attach this Auth0 login to an existing email-matched profile when Auth0 verified the email; the sub unlocks /me.
  const linkSub=auth0Sub&&(authExisting||!emailExisting||authIdentity?.emailVerified)?auth0Sub:null;

  const first=clean(data!.firstName,120);
  const last=clean(data!.lastName,120);
  const role=clean(data!.role,80)||"Caregiver";
  const certifications=clean(data!.certifications,1500);
  const specialties=clean(data!.specialties,2000);
  const languages=clean(data!.languages,1000);
  const years=Math.max(0,Math.min(60,Number(data!.yearsExperience||0)||0));
  // The weekly grid from signup, when filled in, is the availability; its plain-words summary replaces typed shifts.
  const availability=data!.availability?parseAvailability(JSON.stringify(data!.availability)):null;
  const availabilityText=availability?availabilitySummary(availability):'';
  const shifts=availabilityText||clean(data!.shifts,500);
  const floor=hourlyPayFloor(data!.payMin??data!.desiredWage);
  if((data!.payMin!==undefined&&data!.payMin!==null&&data!.payMin!==''||!!clean(data!.desiredWage))&&floor===null)return json({ok:false,error:"Enter a minimum hourly pay between $0 and $200"},{status:400});
  const desiredWage=floor?'$'+floor+'+/hr':'';
  const transportation=clean(data!.transportation,80);
  const travel=Math.max(0,Math.min(100,Number(data!.travelMiles||0)||0));

  if(!initiallyExisting){
    await env.DB.prepare("INSERT OR IGNORE INTO caregivers (id,first_name,last_name,display_name,email,phone,zip,state,role,certifications,specialties,languages,years_experience,shift_preferences,desired_wage,hourly_rate_min,transportation,travel_distance_miles,source,source_detail,work_status,last_confirmed_at,auth0_sub,auth0_email_verified) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'resume_upload','caregiver_resume','actively_looking',CURRENT_TIMESTAMP,?,?)")
      .bind(proposedId,first,last,(first+" "+last).trim(),email,clean(data!.phone,40),zip,state,role,certifications,specialties,languages,years||null,
        shifts,desiredWage,floor||null,transportation,travel||null,auth0Sub,authIdentity?.emailVerified?1:0).run();
  }

  const canonical=auth0Sub
    ?await env.DB.prepare("SELECT id FROM caregivers WHERE auth0_sub=? OR lower(trim(email))=? ORDER BY CASE WHEN auth0_sub=? THEN 0 ELSE 1 END LIMIT 1")
      .bind(auth0Sub,email,auth0Sub).first<{id:string}>()
    :await env.DB.prepare("SELECT id FROM caregivers WHERE lower(trim(email))=? LIMIT 1").bind(email).first<{id:string}>();
  const id=canonical?.id||proposedId;
  const existedBefore=!!initiallyExisting||id!==proposedId;

  await env.DB.prepare("UPDATE caregivers SET first_name=?,last_name=?,display_name=?,email=?,phone=COALESCE(NULLIF(?,''),phone),zip=?,state=?,role=?,certifications=?,specialties=?,languages=?,years_experience=?,shift_preferences=?,desired_wage=?,hourly_rate_min=?,transportation=?,travel_distance_miles=?,work_status=CASE WHEN work_status IN ('closed','unknown') THEN 'actively_looking' ELSE work_status END,last_confirmed_at=CASE WHEN work_status IN ('closed','unknown') THEN CURRENT_TIMESTAMP ELSE last_confirmed_at END,source_detail='caregiver_resume',auth0_sub=COALESCE(?,auth0_sub),auth0_email_verified=CASE WHEN ?=1 THEN 1 ELSE auth0_email_verified END,is_active=1,updated_at=CURRENT_TIMESTAMP WHERE id=?")
    .bind(first,last,(first+" "+last).trim(),email,clean(data!.phone,40),zip,state,role,certifications,specialties,languages,years||null,
      shifts,desiredWage,floor||null,transportation,travel||null,linkSub,linkSub&&authIdentity?.emailVerified?1:0,id).run();

  const referralSlug=clean(data!.referralSlug,120);
  if(referralSlug){
    let referral=await env.DB.prepare("SELECT src.id AS referral_id,src.training_program_id,NULL AS cohort_id FROM school_referral_codes src WHERE src.slug=? AND src.status='active' LIMIT 1")
      .bind(referralSlug).first<{referral_id:string;training_program_id:string;cohort_id:string|null}>();
    if(!referral){
      referral=await env.DB.prepare("SELECT src.id AS referral_id,co.training_program_id,co.id AS cohort_id FROM training_program_cohorts co LEFT JOIN school_referral_codes src ON src.training_program_id=co.training_program_id AND src.status='active' WHERE co.referral_code=? AND co.status='active' ORDER BY src.created_at LIMIT 1")
        .bind(referralSlug).first<{referral_id:string;training_program_id:string;cohort_id:string|null}>();
    }
    if(referral?.referral_id){
      await env.DB.prepare("INSERT OR IGNORE INTO caregiver_referrals(id,caregiver_id,school_referral_code_id,source) VALUES (?,?,?,'school_referral')")
        .bind(crypto.randomUUID(),id,referral.referral_id).run();
      await env.DB.prepare("UPDATE caregivers SET source_training_program_id=?,source_training_cohort_id=?,source_referral_code=?,updated_at=CURRENT_TIMESTAMP WHERE id=?")
        .bind(referral.training_program_id,referral.cohort_id||null,referralSlug,id).run();
    }
  }

  // The ZIP's own town, so the dashboard and employers see "Baltimore, MD" rather than just the state.
  await env.DB.prepare("UPDATE caregivers SET city=? WHERE id=?").bind(zipCity,id).run();
  // The yes answers ticked at signup; nothing ticked leaves an existing profile's answers alone.
  const checklist=parseChecklist(data!.checklist);
  if(checklist.length)await env.DB.prepare("UPDATE caregivers SET checklist=? WHERE id=?").bind(checklist.join(','),id).run();
  if(availabilityText)await env.DB.prepare("UPDATE caregivers SET availability_json=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(JSON.stringify(availability),id).run();
  await setInitialJobAlertOptIn(env,id,data!.jobAlertsEmailOptIn);
  // Text opt-in from the signup checkbox; unticked changes nothing here.
  await saveCaregiverSmsConsent(env,request,{caregiverId:id,consent:data!.smsConsent?true:undefined,source:"caregiver_signup"});
  // "List my profile" from the signup form: a stated yes or no is kept; a form without the box leaves it as it was.
  if(typeof data!.publicListing==="boolean")await saveListingChoice(env,id,{listed:data!.publicListing},"caregiver_signup");
  if(!existedBefore)await linkWorkerSignup(env,id,data!.funnelVisitorId);
  const agencyResult=await scoreCaregiverAgainstAgencies(env,id);
  const caregiver=await env.DB.prepare(`SELECT c.*,zg.lat AS geo_lat,zg.lng AS geo_lng FROM caregivers c ${zipGeoJoin("c")} WHERE c.id=? LIMIT 1`).bind(id).first<Record<string,unknown>>();
  // Employer openings are scored after the response goes out so the caregiver is not kept waiting.
  if(caregiver)await runAfterResponse(ctx,matchCaregiverToOpenings(env,id,"resume_match"));
  const nearbyJobs=caregiver?await nearbyJobsFor(env,caregiver,60):[];

  await env.DB.prepare("INSERT INTO caregiver_resume_imports (id,caregiver_id,source_filename,source_mime_type,source_file_size,parser_version,detected_role,detected_certifications,detected_specialties,detected_email,detected_phone) VALUES (?,?,?,?,?,'carejoys_resume_v2',?,?,?,?,?)")
    .bind(crypto.randomUUID(),id,clean(data!.sourceFilename,240),clean(data!.sourceMimeType,120),Number(data!.sourceFileSize||0)||null,
      role,certifications,specialties,email?1:0,clean(data!.phone,40)?1:0).run();

  let targetJob:null|Record<string,unknown>=null;
  const targetJobId=clean(data!.targetJobId,120);
  if(targetJobId){
    targetJob=await env.DB.prepare("SELECT id,title,employer_name,source_url FROM caregiver_jobs WHERE id=? AND is_published=1 AND status='current' LIMIT 1")
      .bind(targetJobId).first<Record<string,unknown>>();
    if(targetJob){
      await env.DB.prepare("INSERT INTO caregiver_job_apply_events(id,caregiver_job_id,caregiver_id,event_type) VALUES (?,?,?,'profile_completed')")
        .bind(crypto.randomUUID(),targetJobId,id).run();
    }
  }

  const relevant=await env.DB.prepare("SELECT COUNT(*) AS count FROM agency_org_candidate_matches WHERE caregiver_id=? AND fit_score>=40")
    .bind(id).first<{count:number}>();
  const marylandMatching=state==="MD";
  const profilePhotoToken=await issueCaregiverProfilePhotoToken(env,id);
  const resumeUploadToken=await issueCaregiverProfilePhotoToken(env,id,'resume_upload');
  // A new caregiver who isn't signed in gets their sign-in link straight away; it verifies the email and opens the dashboard.
  const loginLinkSent=!authIdentity&&!existedBefore
    ?await sendLoginLink(env,email,'/dashboard').then(()=>!!env.EMAIL,()=>false)
    :false;

  return json({
    ok:true,id,matchedOrganizations:Number(relevant?.count||agencyResult.scored||0),matchedOpenings:nearbyJobs.length,topJobs:nearbyJobs.slice(0,3),
    marylandMatching,existing:existedBefore,profilePhotoToken,resumeUploadToken,profilePhotoUrl:clean(caregiver?.profile_photo_url,500)||null,
    authenticated:!!authIdentity,loginLinkSent,
    targetJob:targetJob?{id:targetJob.id,title:targetJob.title,employerName:targetJob.employer_name,applicationUrl:targetJob.source_url}:null
  },{status:existedBefore?200:201});
}

// /pricing's "who is near you" line. Small counts are reported as "fewer than SUPPLY_MIN_SHOWN" so nobody can be singled out.
async function getCaregiverSupply(url:URL,env:Env){
  const zip=clean(url.searchParams.get("zip"),5);
  if(!/^\d{5}$/.test(zip))return json({ok:false,error:"Enter a five-digit ZIP code."},{status:400});
  const geo=await lookupZip(env.DB,zip);
  if(!geo)return json({ok:true,zip,found:false});
  const s=await localCaregiverSupply(env,geo);
  return json({ok:true,zip,found:true,city:geo.city,state:geo.state,miles:s.miles,jobs:s.jobs,
    caregivers:s.caregivers>=SUPPLY_MIN_SHOWN?s.caregivers:null,caregiversBelow:s.caregivers>=SUPPLY_MIN_SHOWN?null:SUPPLY_MIN_SHOWN
  },{headers:{"cache-control":"public,max-age=900"}});
}

async function getJobsHub(url:URL,env:Env){
  const state=usState(url.searchParams.get("state"));
  if(!state)return json({ok:false,error:"Unknown state"},{status:400});
  const cna=url.searchParams.get("cna")==="1";
  const citySlug=slugify(clean(url.searchParams.get("city"),120));
  const data=await jobsHub(env,{state,citySlug,role:clean(url.searchParams.get("role"),40),page:Number(url.searchParams.get("page")||1),cna,...jobListFilters(url)});
  // The matching caregiver or CNA page for the same place, so each can link to the other.
  const sibling=(await jobsHub(env,{state,citySlug,cna:!cna})).total;
  return json({ok:true,state,city:data.city,total:data.total,page:data.page,pages:data.pages,
    cities:data.cities.filter(c=>c.count>=(cna?CNA_PAGE_MIN_JOBS:CITY_PAGE_MIN_JOBS)).slice(0,40),
    metro:data.metro?{name:data.metro.name,area:data.metro.area}:null,
    cna,sibling,cnaPageMinJobs:CNA_PAGE_MIN_JOBS,
    jobs:data.jobs.map(publicHubJob)
  },{headers:{"cache-control":"public,max-age=300"}});
}

const publicHubJob=(j:Record<string,unknown>)=>({id:j.id,title:normalizeTitle(j.title),role:j.role,employerName:j.employer_name,city:j.city,state:j.state,zip:j.zip,
  employmentType:j.employment_type,payMin:j.pay_min,payMax:j.pay_max,payPeriod:j.pay_period,
  datePosted:j.date_posted,firstSeenAt:j.first_seen_at,lastSeenAt:j.last_seen_at,lastCheckedAt:j.last_checked_at});

/** `?hours=part-time&pay=shown` on a jobs list, from the page URL or the API call. */
const jobListFilters=(url:URL)=>({hours:hoursFilter(url.searchParams.get("hours")),payShown:url.searchParams.get("pay")==="shown"});
const hoursLabel=(hours:string)=>HOURS_FILTERS.find(h=>h.slug===hours)?.label.toLowerCase()||"";
/** The freshness line in the server-rendered job list: "Posted 3 days ago · Checked today". */
const freshnessHtml=(j:Record<string,unknown>)=>{
  const line=freshnessLine({datePosted:j.date_posted,firstSeenAt:j.first_seen_at,lastSeenAt:j.last_seen_at,lastCheckedAt:j.last_checked_at});
  return line?' <small>'+htmlEscape(line)+'</small>':'';
};
/** The hours and pay filter links above a server-rendered job list. Filtered views are noindex; the links keep them one click away. */
function jobFilterLinksHtml(base:string,filters:{hours:string;payShown:boolean}){
  const link=(label:string,qs:string,active:boolean)=>active?'<strong>'+label+'</strong>':'<a href="'+base+(qs?'?'+qs:'')+'">'+label+'</a>';
  const pay=filters.payShown?'pay=shown':'';
  const hours=HOURS_FILTERS.map(h=>link(h.label,[('hours='+h.slug),pay].filter(Boolean).join('&'),filters.hours===h.slug)).join(' · ');
  return '<p>Hours: '+link('All',pay,!filters.hours)+' · '+hours+'</p><p>'+link('Pay shown only',[filters.hours?'hours='+filters.hours:'','pay=shown'].filter(Boolean).join('&'),filters.payShown)+'</p>';
}

async function getGnaJobs(url:URL,env:Env){
  const area=localArea(clean(url.searchParams.get("area"),40)||"maryland");
  if(!area)return json({ok:false,error:"Unknown area"},{status:400});
  const data=await gnaJobs(env,area);
  return json({ok:true,area:area.slug,total:data.total,gna:data.gna,jobs:data.jobs.map(publicHubJob)},{headers:{"cache-control":"public,max-age=300"}});
}

async function getCnaClasses(url:URL,env:Env){
  const area=localArea(clean(url.searchParams.get("area"),40)||"baltimore");
  if(!area)return json({ok:false,error:"Unknown area"},{status:400});
  const data=await cnaClasses(env,area);
  return json({ok:true,area:area.slug,programs:data.programs,jobs:data.jobs},{headers:{"cache-control":"public,max-age=300"}});
}

/** An old `?role=` jobs link: CNA (or GNA) opens the CNA page, anything else the page without the filter. */
function roleRedirect(role:string,here:string,cnaPath:string){
  return new Response(null,{status:301,headers:{location:/^[cg]na$/i.test(role)?cnaPath:here}});
}

async function getNationalJobs(url:URL,env:Env){
  const data=await nationalJobsHub(env,{role:clean(url.searchParams.get("role"),40),page:Number(url.searchParams.get("page")||1),cna:url.searchParams.get("cna")==="1",...jobListFilters(url)});
  return json({ok:true,total:data.total,page:data.page,pages:data.pages,
    states:data.states.map(s=>({code:s.state.code,name:s.state.name,slug:s.state.slug,count:s.count})),
    cities:data.cities.map(c=>({city:c.city,slug:c.slug,state:c.state.code,stateSlug:c.state.slug,count:c.count})),
    jobs:data.jobs.map(publicHubJob)
  },{headers:{"cache-control":"public,max-age=300"}});
}

/** `/api/public/caregivers?state=&city=&page=`: the public directory, one page at a time. */
async function getPublicCaregivers(url:URL,env:Env){
  const state=usState(url.searchParams.get("state"));
  if(url.searchParams.get("state")&&!state)return json({ok:false,error:"Unknown state"},{status:400});
  const citySlug=slugify(clean(url.searchParams.get("city"),120));
  const data=await directoryHub(env,{state,citySlug,page:Number(url.searchParams.get("page")||1)});
  return json({ok:true,state:state?{code:state.code,name:state.name,slug:state.slug}:null,city:data.city,total:data.total,page:data.page,pages:data.pages,
    minListed:DIRECTORY_MIN_LISTED,maxAgeDays:LISTING_MAX_AGE_DAYS,
    states:data.states.map(s=>({code:s.state.code,name:s.state.name,slug:s.state.slug,count:s.count})),
    cities:data.cities,cards:data.cards
  },{headers:{"cache-control":"public,max-age=300"}});
}

async function getPublicCaregiver(env:Env,id:string){
  const card=await publicCaregiverProfile(env,id);
  if(!card)return json({ok:false,error:"This caregiver is not listed",gone:await wasListed(env,id)},{status:await wasListed(env,id)?410:404});
  return json({ok:true,card,maxAgeDays:LISTING_MAX_AGE_DAYS},{headers:{"cache-control":"public,max-age=300"}});
}

async function getPublicJobContext(id:string,env:Env){
  if(!env.DB)return json({ok:false,error:"Database not configured"},{status:503});
  const job=await env.DB.prepare("SELECT id,agency_organization_id,role,state,pay_min,pay_max,pay_period FROM caregiver_jobs WHERE id=? AND is_published=1 AND status='current' LIMIT 1").bind(id).first<Record<string,unknown>>();
  if(!job)return json({ok:false,error:"Job not found"},{status:404});
  return json({ok:true,...await jobPageContext(env,job)},{headers:{"cache-control":"public,max-age=300"}});
}

const APPLY_STEPS=['apply_page_opened','apply_signed_in'] as const;

async function handlePublicJobApply(request:Request,env:Env,jobId:string){
  if(!env.DB)return json({ok:false,error:"Database not configured"},{status:503});
  const cross=rejectCrossSiteWrite(request);if(cross)return cross;
  const data=await readJson(request);
  // Scrapers open apply pages by the hundred (269 on 2026-10-26 against one real page view), so their steps aren't counted.
  const counted=!notAVisitor(request.headers.get("user-agent")||"");
  const job=await env.DB.prepare("SELECT id,source_url FROM caregiver_jobs WHERE id=? AND is_published=1 AND status='current' LIMIT 1")
    .bind(jobId).first<Record<string,unknown>>();
  if(!job)return json({ok:false,error:"Job not found"},{status:404});
  const identity=await caregiverAuthIdentity(request,env);
  let caregiverId=clean(data?.caregiverId,120);
  if(identity?.sub){
    const row=await env.DB.prepare("SELECT id FROM caregivers WHERE auth0_sub=? OR lower(trim(email))=? ORDER BY CASE WHEN auth0_sub=? THEN 0 ELSE 1 END LIMIT 1")
      .bind(identity.sub,identity.email,identity.sub).first<{id:string}>();
    caregiverId=row?.id||caregiverId;
  }
  // The apply page also counts its own steps here, so admin can see where caregivers drop off.
  const step=APPLY_STEPS.find(x=>x===data?.step)||'external_redirect_clicked';
  if(counted)await env.DB.prepare("INSERT INTO caregiver_job_apply_events(id,caregiver_job_id,caregiver_id,event_type) VALUES (?,?,?,?)")
    .bind(crypto.randomUUID(),jobId,caregiverId||null,step).run();
  return json({ok:true,applicationUrl:clean(job.source_url,1000)});
}

/** Scores one caregiver against open openings within reach and upserts `matched` pipeline rows. */
async function matchCaregiverToOpenings(env:Env,caregiverId:string,source:string){
  const caregiver=await env.DB!.prepare(`SELECT c.*,${INVITES_PAUSED_SQL} AS invites_paused,zg.lat AS geo_lat,zg.lng AS geo_lng FROM caregivers c ${zipGeoJoin("c")} WHERE c.id=? LIMIT 1`).bind(caregiverId).first<Record<string,unknown>>();
  // A caregiver who paused invitations isn't matched to anyone until the pause ends.
  if(!caregiver||Number(caregiver.invites_paused)===1)return 0;
  const geo=rowGeo(caregiver);
  // Not openings of an employer whose agency this caregiver already applied to (they're its applicant already), or one they hid from.
  let sql=`SELECT o.*,zg.lat AS geo_lat,zg.lng AS geo_lng FROM openings o ${zipGeoJoin("o")} WHERE o.status='open'
    AND NOT EXISTS (SELECT 1 FROM agency_interests ai JOIN agency_organizations ao ON ao.id=ai.organization_id WHERE ao.claimed_employer_id=o.employer_id AND ai.caregiver_id=?)
    AND NOT EXISTS (SELECT 1 FROM caregiver_hidden_employers h WHERE h.caregiver_id=? AND h.employer_id=o.employer_id)`;
  const args:unknown[]=[caregiverId,caregiverId];
  // A test profile is only ever matched to test workspaces, so no real agency sees it.
  if(Number(caregiver.is_test)===1)sql+=" AND o.employer_id IN (SELECT id FROM employer_leads WHERE is_test=1)";
  if(geo){
    const box=boundingBox(geo,commuteRadiusMiles(caregiver)+MAX_SERVICE_RADIUS_MILES);
    sql+=" AND (zg.lat IS NULL OR (zg.lat BETWEEN ? AND ? AND zg.lng BETWEEN ? AND ?))";
    args.push(box.minLat,box.maxLat,box.minLng,box.maxLng);
  }
  sql+=" ORDER BY o.updated_at DESC LIMIT 500";
  const openings=await env.DB!.prepare(sql).bind(...args).all<Record<string,unknown>>();
  let matched=0;
  for(const opening of openings.results||[]){
    const scored=scoreCandidate(opening,caregiver);
    if(scored.score<=0)continue;
    await env.DB!.prepare(`INSERT INTO candidate_pipeline(id,opening_id,caregiver_id,stage,match_reason,match_score,source)
      VALUES (?,?,?,'matched',?,?,?)
      ON CONFLICT(opening_id,caregiver_id) DO UPDATE SET
        match_reason=excluded.match_reason,match_score=excluded.match_score,updated_at=CURRENT_TIMESTAMP`)
      .bind(crypto.randomUUID(),opening.id,caregiverId,JSON.stringify(scored.reasons),scored.score,source).run();
    matched++;
  }
  return matched;
}

async function handleSchool(request: Request, env: Env) {
  if(!env.DB) return json({ok:false,error:"Database not configured yet"},{status:503});
  const data=await readJson(request);
  if(rejectBot(data)) return json({ok:true},{status:201});
  const guard=await publicFormGuard(request,env,"school_signup",data,8,60);
  if(guard) return guard;
  const error=requireFields(data,["organizationName","contactName","email"]);
  if(error) return json({ok:false,error},{status:400});
  const email=clean(data!.email,320).toLowerCase();
  if(!emailLooksValid(email)) return json({ok:false,error:"Enter a valid email address"},{status:400});
  const id=crypto.randomUUID();
  await env.DB.prepare("INSERT INTO school_leads (id,organization_name,contact_name,email,phone,city,state,program_types,graduating_count,notes,status) VALUES (?,?,?,?,?,?,?,?,?,?,'new')")
    .bind(id,clean(data!.organizationName,250),clean(data!.contactName,200),email,clean(data!.phone,40),clean(data!.city,120),clean(data!.state,80),clean(data!.programTypes,500),clean(data!.graduatingCount,50),clean(data!.notes,1500)).run();
  return json({ok:true,id},{status:201});
}
const SEARCHABLE_CAREGIVER="c.is_active=1 AND c.work_status='actively_looking' AND (c.auth0_email_verified=1 OR (c.source='legacy_carekoya' AND c.activation_completed_at IS NOT NULL)) AND COALESCE(c.is_test,0)=0";
const TALENT_COLUMNS=`c.id,c.first_name,c.last_name,c.display_name,c.city,c.state,c.zip,c.role,c.certifications,c.specialties,c.languages,c.years_experience,c.desired_wage,c.hourly_rate_min,c.hourly_rate_max,c.shift_preferences,c.travel_distance_miles,c.transportation,c.willing_to_drive,c.work_status,c.last_confirmed_at,c.source,c.profile_photo_url,c.bio,c.care_settings,c.preferred_settings,c.employment_types,c.start_availability,c.availability_json,c.license_number,c.license_state,c.checklist,EXISTS(SELECT 1 FROM caregiver_resume_files rf WHERE rf.caregiver_id=c.id) AS has_resume,${HAS_INTRO_VIDEO_SQL},zg.lat AS geo_lat,zg.lng AS geo_lng,zg.state AS geo_state`;
/** Miles from the search center, or null when the caregiver's ZIP is unknown or contradicts the location they typed. */
const talentDistance=(center:{lat:number;lng:number}|null,c:Record<string,unknown>)=>{
  const geo=rowGeo(c);
  return center&&geo&&locationMatchesZip(c)?haversineMiles(center,geo):null;
};
/** The agency filters from a search URL or a saved search's stored query. */
function talentFiltersFrom(q:URLSearchParams):TalentFilters{
  return {shift:clean(q.get("shift"),20),hours:clean(q.get("hours"),20),cert:clean(q.get("cert"),20),car:q.get("car")==="1",
    payMax:Math.max(0,Math.min(200,Number(q.get("payMax"))||0)),language:clean(q.get("language"),40),checked:clean(q.get("checked"),40)};
}
/** Talent network search for a query (a search URL's params or a saved search): eligible caregivers, ranked. */
async function findTalent(db:NonNullable<Env["DB"]>,q:URLSearchParams,employerId:string){
  const role=clean(q.get("role"),80).toLowerCase();
  const preferredRole=clean(q.get("preferredRole"),80).toLowerCase();
  const zip=normalizeZip(q.get("zip"));
  const state=clean(q.get("state"),40).toLowerCase();
  const freshness=clean(q.get("freshness"),30);
  const sort=q.get("sort")==="recent"?"recent":"closest";
  const filters=talentFiltersFrom(q);
  const allDistances=q.get("radius")==='all';
  // "commute" (the default in the dashboard): only caregivers whose own commute reaches the searched ZIP.
  const commuteOnly=q.get("radius")==='commute';
  const radius=commuteOnly?MAX_SEARCH_MILES:Math.max(1,Math.min(MAX_SEARCH_MILES,Number(q.get("radius")||0)||25));
  const center=zip?await lookupZip(db,zip):null;
  // Caregivers who paused invitations or hid from this agency are left out, unless they applied to it.
  let sql=`SELECT ${TALENT_COLUMNS},c.created_at FROM caregivers c ${zipGeoJoin("c")} WHERE ${SEARCHABLE_CAREGIVER} AND (${OPEN_TO_EMPLOYER_SQL} OR ${APPLIED_TO_EMPLOYER_SQL})`;
  const args:unknown[]=[employerId,employerId];
  if(role){ sql+=" AND lower(COALESCE(c.role,'')||' '||COALESCE(c.certifications,'')||' '||COALESCE(c.specialties,'')) LIKE ?"; args.push("%"+role+"%"); }
  if(center&&!allDistances){
    const box=boundingBox(center,radius);
    sql+=" AND zg.lat BETWEEN ? AND ? AND zg.lng BETWEEN ? AND ?"; args.push(box.minLat,box.maxLat,box.minLng,box.maxLng);
  }else if(zip&&!center){ sql+=" AND substr(trim(COALESCE(c.zip,'')),1,5)=?"; args.push(zip); }
  if(state){ sql+=" AND lower(COALESCE(c.state,''))=?"; args.push(state); }
  if(freshness==="confirmed"){ sql+=" AND c.work_status='actively_looking' AND datetime(c.last_confirmed_at)>=datetime('now','-30 days')"; }
  sql+=" ORDER BY CASE WHEN c.last_confirmed_at IS NULL THEN 1 ELSE 0 END, c.last_confirmed_at DESC LIMIT 1000";
  const result=await db.prepare(sql).bind(...args).all<Record<string,unknown>>();
  let rows=(result.results||[]).filter(c=>inUs(c)&&matchesTalentFilters(c,filters)).map(c=>({c,distanceMiles:talentDistance(center,c)}));
  if(center&&!allDistances)rows=rows.filter(r=>r.distanceMiles!==null&&r.distanceMiles<=radius);
  if(center&&commuteOnly)rows=rows.filter(withinCommute);
  if(center){
    rows=sortTalent(rows,sort);
    // An open opening's role breaks ties inside the nearby group, so the people an agency is hiring for lead.
    if(preferredRole){
      const roleText=(c:Record<string,unknown>)=>[c.role,c.certifications,c.specialties].map(v=>clean(v,500).toLowerCase()).join(' ');
      const near=rows.filter(withinCommute),far=rows.filter(r=>!withinCommute(r));
      const fits=(r:typeof rows[number])=>roleText(r.c).includes(preferredRole)?0:1;
      rows=[...near.map((r,i)=>({r,i})).sort((a,b)=>fits(a.r)-fits(b.r)||a.i-b.i).map(x=>x.r),...far];
    }
  }
  return {rows,center,radiusMiles:center&&!allDistances&&!commuteOnly?radius:null};
}
/** True when the caregiver lives too far from the opening (or in another state) to take it. */
const outOfReach=(opening:Record<string,unknown>,c:Record<string,unknown>)=>{
  const {reasons}=scoreCandidate(opening,c);
  return reasons.includes('outside commute radius')||reasons.includes('different state');
};
/** The employer's open openings with their location, to say which ones each caregiver could commute to. */
async function openOpeningsWithGeo(env:Env,workspaceId:string){
  const result=await env.DB!.prepare(`SELECT o.*,zg.lat AS geo_lat,zg.lng AS geo_lng FROM openings o ${zipGeoJoin("o")} WHERE o.employer_id=? AND o.status='open'`).bind(workspaceId).all<Record<string,unknown>>();
  return result.results||[];
}
/** Ids of the openings a caregiver can be invited to: the search ZIP doesn't decide this, the job's location does. */
const invitableOpeningIds=(openings:Record<string,unknown>[],c:Record<string,unknown>)=>openings.filter(o=>!outOfReach(o,c)).map(o=>String(o.id));
async function searchCandidates(url: URL, env: Env, employerId:string) {
  if(!env.DB) return json({ok:false,error:"Database not configured yet"},{status:503});
  const limited=await browseLimit(env,employerId,"talent_search",DAILY_TALENT_SEARCHES);
  if(limited)return limited;
  const [{rows,radiusMiles},openings]=await Promise.all([findTalent(env.DB,url.searchParams,employerId),openOpeningsWithGeo(env,employerId)]);
  const nearby=rows.filter(withinCommute).length;
  return json({ok:true,total:rows.length,nearby,radiusMiles,
    candidates:rows.slice(0,100).map(r=>({...talentCandidate(r.c,r.distanceMiles),withinCommute:withinCommute(r),invitableOpeningIds:invitableOpeningIds(openings,r.c)}))});
}
const TALENT_ALERT_KEYS=["role","zip","radius","state","freshness","shift","hours","cert","car","payMax","language","checked"];
const MAX_TALENT_ALERTS=5;
/** A saved search's query, kept to the known filter keys so stored rows never carry anything else. */
function talentAlertQuery(raw:unknown){
  const from=new URLSearchParams(clean(raw,1000));
  const q=new URLSearchParams();
  for(const k of TALENT_ALERT_KEYS){const v=clean(from.get(k),80);if(v&&v!=='all')q.set(k,v)}
  return q;
}
/** A saved search in plain words: "CNA · Overnights · near 21201". */
function talentAlertLabel(q:URLSearchParams){
  const words:Record<string,Record<string,string>>={shift:{overnight:'Overnights',live_in:'Live-in',weekends:'Weekends'},hours:{full_time:'Full time',part_time:'Part time',per_diem:'Per diem'},
    checked:Object.fromEntries(CHECKLIST.map(([k,l])=>[k,l]))};
  const parts=[q.get("role"),q.get("cert"),words.shift[q.get("shift")||''],words.hours[q.get("hours")||''],q.get("language"),q.get("payMax")?'Up to $'+q.get("payMax")+'/hr':'',
    q.get("car")==='1'?'Has a car':'',words.checked[q.get("checked")||''],q.get("zip")?(q.get("radius")==='commute'?'within commuting distance of ':q.get("radius")?'within '+q.get("radius")+' mi of ':'near ')+q.get("zip"):''];
  return parts.filter(Boolean).join(' · ')||'Everyone available';
}
/** Saved searches an employer gets emailed about when new caregivers match: list, create and delete. */
async function talentAlerts(request:Request,env:Env,workspaceId:string,alertId?:string){
  const db=env.DB!;
  if(request.method==="DELETE"&&alertId){
    await db.prepare("DELETE FROM talent_alerts WHERE id=? AND employer_id=?").bind(alertId,workspaceId).run();
    return json({ok:true});
  }
  if(request.method==="POST"){
    const data=await readJson(request);
    const q=talentAlertQuery(data?.query);
    const count=await db.prepare("SELECT COUNT(*) AS n FROM talent_alerts WHERE employer_id=?").bind(workspaceId).first<{n:number}>();
    if(Number(count?.n||0)>=MAX_TALENT_ALERTS)return json({ok:false,error:`You can keep up to ${MAX_TALENT_ALERTS} alerts. Turn one off to add another.`},{status:400});
    const existing=await db.prepare("SELECT id FROM talent_alerts WHERE employer_id=? AND query=?").bind(workspaceId,q.toString()).first();
    if(!existing){
      await db.prepare("INSERT INTO talent_alerts(id,employer_id,query,label,off_token) VALUES (?,?,?,?,?)")
        .bind(crypto.randomUUID(),workspaceId,q.toString(),talentAlertLabel(q),crypto.randomUUID()+'-'+crypto.randomUUID()).run();
    }
  }
  const rows=await db.prepare("SELECT id,label,query,created_at FROM talent_alerts WHERE employer_id=? ORDER BY created_at").bind(workspaceId).all<Record<string,unknown>>();
  return json({ok:true,alerts:(rows.results||[]).map(r=>({id:r.id,label:r.label,query:r.query,createdAt:r.created_at}))});
}
/** The one-click "turn off this alert" link in an alert email. */
async function turnOffTalentAlert(url:URL,env:Env){
  const token=clean(url.searchParams.get("token"),200);
  if(token&&env.DB)await env.DB.prepare("DELETE FROM talent_alerts WHERE off_token=?").bind(token).run();
  return new Response(`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Alert turned off</title><body style="font-family:Arial,sans-serif;background:#ffffff;color:#191e49;padding:48px 20px;text-align:center"><h1 style="font-weight:600">This alert is off.</h1><p>You won't get emails for this search anymore. <a href="/hiring?tab=talent">Open Find caregivers</a></p></body>`,{headers:{'content-type':'text/html; charset=utf-8'}});
}
/**
 * Daily: for each saved search, caregivers who joined since the last check and live within commuting range (or the
 * search's radius). One email per alert with new people; the check time moves forward either way.
 */
async function sendTalentAlerts(env:Env,limit=200){
  if(!env.DB||!env.EMAIL)return {sent:0};
  const alerts=await env.DB.prepare(`SELECT a.id,a.employer_id,a.query,a.label,a.last_checked_at,a.off_token,e.email,e.contact_name FROM talent_alerts a JOIN employer_leads e ON e.id=a.employer_id
    WHERE e.approved_at IS NOT NULL AND e.email!='' ORDER BY a.last_checked_at LIMIT ?`).bind(limit).all<Record<string,unknown>>();
  let sent=0;
  for(const alert of alerts.results||[]){
    const since=clean(alert.last_checked_at,40);
    const checkedAt=new Date().toISOString().replace('T',' ').slice(0,19);
    const q=new URLSearchParams(clean(alert.query,1000));
    const {rows,radiusMiles}=await findTalent(env.DB,q,clean(alert.employer_id,100));
    const fresh=rows.filter(r=>clean(r.c.created_at,40)>since&&(radiusMiles!==null||withinCommute(r)));
    if(fresh.length){
      const people=fresh.slice(0,5).map(r=>{const p=talentCandidate(r.c,r.distanceMiles);return {name:String(p.name),detail:[p.role,[p.city,p.state].filter(Boolean).join(', '),distanceLabel(p.distanceMiles)].filter(Boolean).join(' · ')}});
      const message=talentAlertEmail({recipientName:clean(alert.contact_name,120),label:clean(alert.label,300),count:fresh.length,people,
        link:'https://carejoys.com/hiring?tab=talent&'+q.toString(),offLink:'https://carejoys.com/talent-alert/off?token='+encodeURIComponent(clean(alert.off_token,200))});
      try{
        await env.EMAIL.send({from:'CareJoys <hello@carejoys.com>',to:clean(alert.email,320),subject:message.subject,html:message.html,text:message.text});
        await env.DB.prepare("UPDATE talent_alerts SET last_sent_at=CURRENT_TIMESTAMP WHERE id=?").bind(alert.id).run();
        sent++;
      }catch(error){console.error('talent alert failed',error)}
    }
    await env.DB.prepare("UPDATE talent_alerts SET last_checked_at=? WHERE id=?").bind(checkedAt,alert.id).run();
  }
  return {sent};
}
/** One caregiver from the network, for the profile panel and its own page. */
async function talentProfile(id:string,url:URL,env:Env,employerId:string){
  if(!env.DB) return json({ok:false,error:"Database not configured yet"},{status:503});
  const limited=await browseLimit(env,employerId,"talent_view",DAILY_PROFILE_VIEWS);
  if(limited)return limited;
  const c=await env.DB.prepare(`SELECT ${TALENT_COLUMNS} FROM caregivers c ${zipGeoJoin("c")} WHERE c.id=? AND ${SEARCHABLE_CAREGIVER} AND (${OPEN_TO_EMPLOYER_SQL} OR ${APPLIED_TO_EMPLOYER_SQL}) LIMIT 1`).bind(id,employerId,employerId).first<Record<string,unknown>>();
  if(!c||!inUs(c))return json({ok:false,error:"This caregiver isn’t available right now."},{status:404});
  const zip=normalizeZip(url.searchParams.get("zip"));
  const center=zip?await lookupZip(env.DB,zip):null;
  const distanceMiles=talentDistance(center,c);
  const openings=await openOpeningsWithGeo(env,employerId);
  return json({ok:true,candidate:{...talentCandidate(c,distanceMiles),withinCommute:withinCommute({c,distanceMiles}),invitableOpeningIds:invitableOpeningIds(openings,c)}});
}
/** Employer-facing profiles for caregivers who applied to an agency, whether or not they show in search right now. */
async function caregiverProfiles(env:Env,ids:string[]){
  const out=new Map<string,unknown>();
  for(let i=0;i<ids.length;i+=50){
    const chunk=ids.slice(i,i+50);
    if(!chunk.length)continue;
    const rows=await env.DB!.prepare(`SELECT ${TALENT_COLUMNS} FROM caregivers c ${zipGeoJoin("c")} WHERE c.id IN (${chunk.map(()=>"?").join(",")})`).bind(...chunk).all<Record<string,unknown>>();
    for(const c of rows.results||[])out.set(String(c.id),talentCandidate(c,null));
  }
  return out;
}
/**
 * Adds a caregiver found in the network to one of the employer's openings as a match, so the usual invite,
 * response and introduction rules apply. Returns the pipeline row, new or existing.
 */
async function addTalentToOpening(request:Request,env:Env,workspaceId:string,openingId:string){
  const data=await readJson(request);
  const caregiverId=clean(data?.caregiverId,100);
  if(!caregiverId)return json({ok:false,error:"Choose a caregiver"},{status:400});
  const opening=await env.DB!.prepare(`SELECT o.*,zg.lat AS geo_lat,zg.lng AS geo_lng FROM openings o ${zipGeoJoin("o")} WHERE o.id=? AND o.employer_id=?`).bind(openingId,workspaceId).first<Record<string,unknown>>();
  if(!opening)return json({ok:false,error:"Opening not found"},{status:404});
  const c=await env.DB!.prepare(`SELECT c.*,zg.lat AS geo_lat,zg.lng AS geo_lng FROM caregivers c ${zipGeoJoin("c")} WHERE c.id=? AND ${SEARCHABLE_CAREGIVER} AND ${OPEN_TO_EMPLOYER_SQL} LIMIT 1`).bind(caregiverId,workspaceId).first<Record<string,unknown>>();
  if(!c||!inUs(c))return json({ok:false,error:"This caregiver isn’t available right now."},{status:404});
  const scored=scoreCandidate(opening,c);
  // A caregiver who lives beyond their own commute from the opening (and its service area) can't take the job.
  if(outOfReach(opening,c))
    return json({ok:false,error:`${publicName(c.first_name,c.last_name,c.display_name)} lives too far from ${clean(opening.title,200)||'this opening'} to commute.`},{status:409});
  if(await alreadyApplied(env,workspaceId,caregiverId))return json({ok:false,error:"This caregiver already applied to your agency. They’re in your candidates."},{status:409});
  // Picked by a person, so it is kept even when automatic matching would have scored it out.
  const reasons=scored.score>0?scored.reasons:[];
  await env.DB!.prepare("INSERT OR IGNORE INTO candidate_pipeline (id,opening_id,caregiver_id,stage,match_reason,match_score,source) VALUES (?,?,?,'matched',?,?,'talent_network')")
    .bind(crypto.randomUUID(),openingId,caregiverId,JSON.stringify(reasons),Math.max(0,scored.score)).run();
  const row=await env.DB!.prepare("SELECT id,stage FROM candidate_pipeline WHERE opening_id=? AND caregiver_id=?").bind(openingId,caregiverId).first<Record<string,unknown>>();
  return json({ok:true,pipelineId:row?.id,stage:row?.stage});
}
/** One caregiver as employers see them in Talent network search. The caregiver's own preview uses the same shape. */
function talentCandidate(c:Record<string,unknown>,distanceMiles:number|null){
  return {
    id:c.id,
    name:publicName(c.first_name,c.last_name,c.display_name),
    // City, state and distance only: the full ZIP and any contact details in the bio wait for the caregiver's yes.
    city:c.city,state:c.state,role:c.role,certifications:listText(c.certifications),specialties:listText(c.specialties),languages:listText(c.languages),
    careSettings:listText(c.care_settings),preferredSettings:listText(c.preferred_settings),bio:scrubBio(c.bio),employmentTypes:listText(c.employment_types),startAvailability:c.start_availability,
    licensed:!!c.license_number,licenseState:c.license_state,hasResume:Number(c.has_resume)===1,checklist:parseChecklist(c.checklist),
    yearsExperience:c.years_experience,desiredWage:c.desired_wage,rateMin:c.hourly_rate_min,rateMax:c.hourly_rate_max,
    shifts:c.shift_preferences,schedule:availabilityByDay(parseAvailability(c.availability_json)),travelMiles:c.travel_distance_miles,transportation:c.transportation,willingToDrive:!!c.willing_to_drive,
    workStatus:c.work_status,lastConfirmedAt:c.last_confirmed_at,freshness:freshnessLabel(c.work_status,c.last_confirmed_at),source:c.source,profilePhotoUrl:c.profile_photo_url,
    introVideoUrl:Number(c.has_intro_video)===1?"/api/caregivers/"+encodeURIComponent(String(c.id))+"/video":undefined,
    distanceMiles:distanceMiles===null?null:Math.round(distanceMiles*10)/10
  };
}
/** The signed-in caregiver's own card exactly as employers see it, and whether search shows it at all. */
async function myEmployerView(env:Env,identity:Parameters<typeof caregiverForIdentity>[1]){
  if(!identity)return json({ok:false,error:"Sign in required"},{status:401});
  const caregiverId=await caregiverForIdentity(env,identity);
  if(!caregiverId)return json({ok:false,error:"No caregiver profile yet"},{status:404});
  const c=await env.DB!.prepare(`SELECT c.*,(${SEARCHABLE_CAREGIVER}) AS searchable,EXISTS(SELECT 1 FROM caregiver_resume_files rf WHERE rf.caregiver_id=c.id) AS has_resume,${HAS_INTRO_VIDEO_SQL} FROM caregivers c WHERE c.id=?`).bind(caregiverId).first<Record<string,unknown>>();
  if(!c)return json({ok:false,error:"No caregiver profile yet"},{status:404});
  const candidate=talentCandidate(c,null);
  // The employer photo and video URLs need an employer session; the caregiver previews their own copies.
  return json({ok:true,visible:Number(c.searchable)===1,candidate:{...candidate,profilePhotoUrl:c.profile_photo_url?"/api/me/photo?v="+encodeURIComponent(String(c.updated_at||"")):candidate.profilePhotoUrl,
    introVideoUrl:candidate.introVideoUrl?"/api/me/video":undefined}});
}
async function getWorkspace(id:string, env:Env) {
  const workspace=await requireWorkspace(env,id);
  if(!workspace) return json({ok:false,error:"Workspace not found"},{status:404});
  const openings=await env.DB!.prepare(`SELECT o.*,
    (SELECT COUNT(*) FROM interview_slots s WHERE s.opening_id=o.id AND s.status='available' AND datetime(s.starts_at)>datetime('now')) AS available_interview_slots,
    (SELECT j.id FROM caregiver_jobs j WHERE j.id=o.caregiver_job_id AND j.source_provider='carejoys' AND j.is_published=1 AND j.status='current') AS job_page_id
    FROM openings o WHERE o.employer_id=? ORDER BY o.created_at DESC`).bind(id).all();
  const pipelineCount=await env.DB!.prepare("SELECT COUNT(*) AS count FROM candidate_pipeline cp JOIN openings o ON o.id=cp.opening_id WHERE o.employer_id=?").bind(id).first<{count:number}>();
  const approval=await approvalFor(env,id);
  // Send a one-time admin review notification even when pending accounts no longer call match/search APIs.
  if(!approval.approved)await pendingApprovalResponse(env,id);
  // "Invites this week: X of Y" on the dashboard.
  return json({ok:true,workspace,approval,openings:openings.results||[],pipelineCount:Number(pipelineCount?.count||0),inviteAllowance:await inviteAllowance(env,id)});
}
async function createOpening(id:string,request:Request,env:Env) {
  const workspace=await requireWorkspace(env,id);
  if(!workspace) return json({ok:false,error:"Workspace not found"},{status:404});
  const data=await readJson(request);
  const error=requireFields(data,["role","zip"]);
  if(error) return json({ok:false,error},{status:400});
  const openingId=crypto.randomUUID();
  const zipInfo=await lookupZip(env.DB,data!.zip);
  if(!clean(data!.title,200))data!.title=openingName(clean(data!.role,80),clean(data!.city,120)||zipInfo?.city||"");
  const shift=openingShift(data!.schedule,clean(data!.shifts,300));
  await env.DB!.prepare("INSERT INTO openings (id,employer_id,title,role,city,state,zip,pay_min,pay_max,shift_preferences,schedule_json,transportation_required,requirements,service_radius_miles,status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?, 'open')")
    .bind(openingId,id,clean(data!.title,200),clean(data!.role,80),clean(data!.city,120)||zipInfo?.city||"",clean(data!.state,80)||zipInfo?.state||"",clean(data!.zip,20),Number(data!.payMin||0)||null,Number(data!.payMax||0)||null,shift.shifts,shift.scheduleJson,data!.transportationRequired===true?1:0,clean(data!.requirements,1200),serviceRadiusMiles({service_radius_miles:data!.serviceRadiusMiles})||null).run();
  // A claimed agency's listing also goes up as a public CareJoys job page (src/postedJobs.ts).
  const jobId=await syncPostedJob(env.DB!,openingId);
  return json({ok:true,id:openingId,jobId},{status:201});
}
async function matchOpening(workspaceId:string,openingId:string,env:Env,pruneStale=false) {
  const workspace=await requireWorkspace(env,workspaceId);
  if(!workspace) return json({ok:false,error:"Workspace not found"},{status:404});
  const opening=await env.DB!.prepare(`SELECT o.*,zg.lat AS geo_lat,zg.lng AS geo_lng FROM openings o ${zipGeoJoin("o")} WHERE o.id=? AND o.employer_id=?`).bind(openingId,workspaceId).first<Record<string,unknown>>();
  if(!opening) return json({ok:false,error:"Opening not found"},{status:404});
  if(clean(opening.status)==="closed") return json({ok:false,error:"This opening is closed. Reopen it to match caregivers."},{status:409});
  // Prefilter in SQL: within the widest allowed commute of the opening, or the same state when the opening has no known ZIP.
  const openingGeo=rowGeo(opening);
  let candidateSql=`SELECT c.*,zg.lat AS geo_lat,zg.lng AS geo_lng FROM caregivers c ${zipGeoJoin("c")} WHERE ${SEARCHABLE_CAREGIVER} AND ${OPEN_TO_EMPLOYER_SQL}`;
  const candidateArgs:unknown[]=[workspaceId];
  if(openingGeo){
    const box=boundingBox(openingGeo,MAX_SEARCH_MILES+serviceRadiusMiles(opening));
    candidateSql+=" AND (zg.lat IS NULL OR (zg.lat BETWEEN ? AND ? AND zg.lng BETWEEN ? AND ?))";
    candidateArgs.push(box.minLat,box.maxLat,box.minLng,box.maxLng);
  }else if(clean(opening.state)){
    candidateSql+=" AND (COALESCE(c.state,'')='' OR upper(c.state)=upper(?))";
    candidateArgs.push(clean(opening.state));
  }
  const result=await env.DB!.prepare(candidateSql).bind(...candidateArgs).all<Record<string,unknown>>();
  // Caregivers who already applied to this employer's agency are in its candidates as applicants, not as matches.
  const applied=await appliedCaregiverIds(env,workspaceId);
  const scored=(result.results||[]).filter(c=>inUs(c)&&!applied.has(String(c.id))).map(c=>({c,...scoreCandidate(opening,c)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,50);
  for(const item of scored){
    const pipelineId=crypto.randomUUID();
    // Re-matching refreshes the score and reasons, so an edited opening re-ranks everyone.
    await env.DB!.prepare(`INSERT INTO candidate_pipeline (id,opening_id,caregiver_id,stage,match_reason,match_score,source) VALUES (?,?,?,'matched',?,?, 'carejoys_match')
      ON CONFLICT(opening_id,caregiver_id) DO UPDATE SET match_reason=excluded.match_reason,match_score=excluded.match_score`)
      .bind(pipelineId,openingId,item.c.id,JSON.stringify(item.reasons),item.score).run();
  }
  // After an edit, drop matches that no longer fit and that the employer hasn't invited, saved or written notes on.
  if(pruneStale){
    const keep=scored.map(x=>String(x.c.id));
    await env.DB!.prepare(`DELETE FROM candidate_pipeline WHERE opening_id=? AND stage='matched' AND contacted_at IS NULL AND favorited_at IS NULL AND COALESCE(employer_notes,'')=''
      ${keep.length?`AND caregiver_id NOT IN (${keep.map(()=>"?").join(",")})`:""}`).bind(openingId,...keep).run();
  }
  return json({ok:true,matched:scored.length,top:scored.slice(0,10).map(x=>({id:x.c.id,name:publicName(x.c.first_name,x.c.last_name,x.c.display_name),score:x.score,reasons:x.reasons,distanceMiles:x.distanceMiles===null?null:Math.round(x.distanceMiles*10)/10,freshness:freshnessLabel(x.c.work_status,x.c.last_confirmed_at),city:x.c.city,state:x.c.state,role:x.c.role}))});
}
async function getPipeline(workspaceId:string,url:URL,env:Env) {
  const workspace=await requireWorkspace(env,workspaceId);
  if(!workspace) return json({ok:false,error:"Workspace not found"},{status:404});
  const openingId=clean(url.searchParams.get("openingId"),80);
  let sql=`SELECT cp.id,cp.opening_id,cp.stage,cp.match_score,cp.match_reason,cp.contacted_at,cp.responded_at,cp.qualified_at,cp.interview_at,cp.hired_at,cp.response_value,cp.rejected_reason,cp.employer_notes,cp.favorited_at,o.title,o.role AS opening_role,c.id AS caregiver_id,c.first_name,c.last_name,c.display_name,c.city,c.state,c.zip,c.role,c.certifications,c.specialties,c.languages,c.years_experience,c.desired_wage,c.hourly_rate_min,c.hourly_rate_max,c.shift_preferences,c.travel_distance_miles,c.transportation,c.willing_to_drive,c.work_status,c.last_confirmed_at,c.source,c.profile_photo_url,c.bio,c.care_settings,c.preferred_settings,c.employment_types,c.start_availability,c.availability_json,c.license_number,c.license_state,c.checklist,EXISTS(SELECT 1 FROM caregiver_resume_files rf WHERE rf.caregiver_id=c.id) AS has_resume,${HAS_INTRO_VIDEO_SQL},
    CASE WHEN cp.response_value='interested' THEN c.email ELSE NULL END AS contact_email,
    CASE WHEN cp.response_value='interested' THEN c.phone ELSE NULL END AS contact_phone
    FROM candidate_pipeline cp JOIN openings o ON o.id=cp.opening_id JOIN caregivers c ON c.id=cp.caregiver_id WHERE o.employer_id=?
      AND (cp.stage!='matched' OR (c.is_active=1 AND c.work_status='actively_looking'
       AND (c.auth0_email_verified=1 OR (c.source='legacy_carekoya' AND c.activation_completed_at IS NOT NULL)) AND ${OPEN_TO_EMPLOYER_SQL}))`;
  const args:unknown[]=[workspaceId,workspaceId];
  if(openingId){ sql+=" AND cp.opening_id=?"; args.push(openingId); }
  sql+=" ORDER BY cp.match_score DESC, cp.created_at DESC LIMIT 250";
  const rows=await env.DB!.prepare(sql).bind(...args).all<Record<string,unknown>>();
  const locked=await lockedIntroductions(env,workspaceId);
  // Each row carries the caregiver's full employer-facing profile, the same card the Talent network shows.
  return json({ok:true,pipeline:(rows.results||[]).map(r=>{
    const profile=talentCandidate({...r,id:r.caregiver_id},null);
    let reasons:string[]=[];
    try{const parsed=JSON.parse(clean(r.match_reason,2000)||"[]");if(Array.isArray(parsed))reasons=parsed.filter(x=>typeof x==="string")}catch{}
    return {id:r.id,opening_id:r.opening_id,stage:r.stage,match_score:r.match_score,match_reasons:reasons,contacted_at:r.contacted_at,responded_at:r.responded_at,
      interview_at:r.interview_at,hired_at:r.hired_at,response_value:r.response_value,rejected_reason:r.rejected_reason,title:r.title,opening_role:r.opening_role,
      caregiver_id:r.caregiver_id,name:profile.name,city:r.city,state:r.state,role:r.role,certifications:r.certifications,freshness:profile.freshness,
      profilePhotoUrl:r.profile_photo_url,contact_email:locked.has(clean(r.id,100))?null:r.contact_email,contact_phone:locked.has(clean(r.id,100))?null:r.contact_phone||null,contact_locked:locked.has(clean(r.id,100)),employer_notes:r.employer_notes||'',favorite:!!r.favorited_at,
      resume_url:Number(r.has_resume)===1&&r.contact_email&&!locked.has(clean(r.id,100))?'/api/pipeline/'+encodeURIComponent(clean(r.id,100))+'/resume':null,profile};
  })});
}
/** A caregiver's resume file, for an employer they said yes to (and whose introduction isn't locked behind billing). */
async function pipelineResume(workspaceId:string,pipelineId:string,env:Env){
  const row=await env.DB!.prepare("SELECT cp.id,cp.caregiver_id,cp.response_value FROM candidate_pipeline cp JOIN openings o ON o.id=cp.opening_id WHERE cp.id=? AND o.employer_id=?").bind(pipelineId,workspaceId).first<Record<string,unknown>>();
  if(!row) return json({ok:false,error:"Pipeline record not found"},{status:404});
  if(row.response_value!=="interested") return json({ok:false,error:"The resume is shared once the caregiver says they’re interested."},{status:403});
  if((await lockedIntroductions(env,workspaceId)).has(clean(row.id,100))) return json({ok:false,error:"Upgrade to see this caregiver’s contact details and resume."},{status:402});
  return resumeDownload(env,clean(row.caregiver_id,120));
}
/** Edits an opening and re-ranks its matches, or closes or reopens it. Closing tells caregivers still waiting that the role is filled. */
async function updateOpening(workspaceId:string,openingId:string,request:Request,env:Env) {
  const opening=await env.DB!.prepare("SELECT * FROM openings WHERE id=? AND employer_id=?").bind(openingId,workspaceId).first<Record<string,unknown>>();
  if(!opening) return json({ok:false,error:"Opening not found"},{status:404});
  const data=await readJson(request);
  const status=clean(data?.status,20);
  if(status==="closed"){
    await env.DB!.prepare("UPDATE openings SET status='closed',closed_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(openingId).run();
    await syncPostedJob(env.DB!,openingId);
    const notified=await sendRoleClosedNotices(env,{openingId},true).catch(()=>0);
    return json({ok:true,status:"closed",notified});
  }
  if(status==="open"){
    await env.DB!.prepare("UPDATE openings SET status='open',closed_at=NULL,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(openingId).run();
    await syncPostedJob(env.DB!,openingId);
    return json({ok:true,status:"open"});
  }
  const error=requireFields(data,["role","zip"]);
  if(error) return json({ok:false,error},{status:400});
  const zipInfo=await lookupZip(env.DB,data!.zip);
  const shift=openingShift(data!.schedule,clean(data!.shifts,300));
  const role=clean(data!.role,80),city=clean(data!.city,120)||zipInfo?.city||"";
  await env.DB!.prepare("UPDATE openings SET title=?,role=?,city=?,state=?,zip=?,pay_min=?,pay_max=?,shift_preferences=?,schedule_json=?,transportation_required=?,requirements=?,service_radius_miles=?,updated_at=CURRENT_TIMESTAMP WHERE id=?")
    .bind(clean(data!.title,200)||openingName(role,city),role,city,clean(data!.state,80)||zipInfo?.state||"",clean(data!.zip,20),Number(data!.payMin||0)||null,Number(data!.payMax||0)||null,
      shift.shifts,shift.scheduleJson,data!.transportationRequired===true?1:0,clean(data!.requirements,2000),serviceRadiusMiles({service_radius_miles:data!.serviceRadiusMiles})||null,openingId).run();
  await syncPostedJob(env.DB!,openingId);
  // Re-rank right away, except for a closed opening or an account still waiting on approval (matching unlocks then).
  if(clean(opening.status)==="closed"||!(await approvalFor(env,workspaceId)).approved)return json({ok:true});
  return matchOpening(workspaceId,openingId,env,true);
}

async function updatePipeline(workspaceId:string,pipelineId:string,request:Request,env:Env) {
  const workspace=await requireWorkspace(env,workspaceId);
  if(!workspace) return json({ok:false,error:"Workspace not found"},{status:404});
  const data=await readJson(request);
  const owned=await env.DB!.prepare("SELECT cp.id,cp.stage,cp.rejected_reason,cp.contacted_at,cp.response_value,cp.interview_at FROM candidate_pipeline cp JOIN openings o ON o.id=cp.opening_id WHERE cp.id=? AND o.employer_id=?").bind(pipelineId,workspaceId).first<Record<string,unknown>>();
  if(!owned) return json({ok:false,error:"Pipeline record not found"},{status:404});
  if(data?.stage===undefined&&(data?.notes!==undefined||data?.favorite!==undefined)){
    if(data.notes!==undefined)await env.DB!.prepare("UPDATE candidate_pipeline SET employer_notes=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(clean(data.notes,4000),pipelineId).run();
    if(data.favorite!==undefined)await env.DB!.prepare("UPDATE candidate_pipeline SET favorited_at=CASE WHEN ? THEN COALESCE(favorited_at,CURRENT_TIMESTAMP) ELSE NULL END,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(data.favorite===true?1:0,pipelineId).run();
    return json({ok:true});
  }
  const stage=clean(data?.stage,40);
  if(stage==="restore"){
    // Only the employer's own "Not a fit" can be undone; a caregiver's "not interested" stays.
    if(owned.stage!=="rejected"||owned.rejected_reason!=="employer_not_a_fit") return json({ok:false,error:"Only caregivers you marked not a fit can be restored"},{status:409});
    const back=owned.interview_at?"interview":owned.response_value==="interested"?"interested":owned.contacted_at?"contacted":"matched";
    await env.DB!.prepare("UPDATE candidate_pipeline SET stage=?,rejected_reason=NULL,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(back,pipelineId).run();
    return json({ok:true,stage:back});
  }
  // Invited, interested and a booked interview time come only from real invitations and the caregiver's own answers.
  // The employer's own marks: Interviewing (after a yes, with no time), Hired and Not a fit.
  const allowed=["interview","hired","rejected"];
  if(!allowed.includes(stage)) return json({ok:false,error:"Invalid stage"},{status:400});
  if(stage==="interview"){
    if(owned.response_value!=="interested") return json({ok:false,error:"Mark someone interviewing once they’ve said yes."},{status:409});
    await env.DB!.prepare("UPDATE candidate_pipeline SET stage='interview',updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(pipelineId).run();
    return json({ok:true});
  }
  if(stage==="hired") await env.DB!.prepare("UPDATE candidate_pipeline SET stage='hired',hired_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(pipelineId).run();
  else{
    await env.DB!.prepare("UPDATE candidate_pipeline SET stage='rejected',rejected_reason='employer_not_a_fit',updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(pipelineId).run();
    // A caregiver who said yes hears back instead of waiting. Only the ones who said yes; a plain match never knew.
    if(owned.response_value==="interested"){
      const row=await env.DB!.prepare("SELECT opening_id FROM candidate_pipeline WHERE id=?").bind(pipelineId).first<Record<string,unknown>>();
      await sendRoleClosedNotices(env,{openingId:clean(row?.opening_id,100),pipelineId},false).catch(()=>0);
    }
  }
  return json({ok:true});
}



async function sha256Hex(value:string){
  const bytes=new TextEncoder().encode(value);
  const hash=await crypto.subtle.digest("SHA-256",bytes);
  return Array.from(new Uint8Array(hash)).map((b)=>b.toString(16).padStart(2,"0")).join("");
}

async function activationStats(env:Env){
  if(!env.DB) return json({ok:false,error:"Database not configured"},{status:503});
  const row=await env.DB.prepare("SELECT COUNT(*) AS total, SUM(CASE WHEN email IS NOT NULL AND email != '' THEN 1 ELSE 0 END) AS with_email, SUM(CASE WHEN phone IS NOT NULL AND phone != '' THEN 1 ELSE 0 END) AS with_phone, SUM(CASE WHEN activation_sent_at IS NOT NULL THEN 1 ELSE 0 END) AS sent, SUM(CASE WHEN activation_opened_at IS NOT NULL THEN 1 ELSE 0 END) AS opened, SUM(CASE WHEN activation_completed_at IS NOT NULL THEN 1 ELSE 0 END) AS completed, SUM(CASE WHEN work_status='actively_looking' THEN 1 ELSE 0 END) AS actively_looking, SUM(CASE WHEN work_status='not_looking' THEN 1 ELSE 0 END) AS not_looking, SUM(CASE WHEN work_status='maybe_later' THEN 1 ELSE 0 END) AS maybe_later FROM caregivers WHERE source='legacy_carekoya'").first<Record<string,unknown>>();
  return json({ok:true,stats:{
    total:Number(row?.total||0),withEmail:Number(row?.with_email||0),withPhone:Number(row?.with_phone||0),
    sent:Number(row?.sent||0),opened:Number(row?.opened||0),completed:Number(row?.completed||0),
    activelyLooking:Number(row?.actively_looking||0),notLooking:Number(row?.not_looking||0),maybeLater:Number(row?.maybe_later||0)
  }});
}

async function getActivation(url:URL,env:Env){
  if(!env.DB) return json({ok:false,error:"Database not configured"},{status:503});
  const token=clean(url.searchParams.get("token"),200);
  if(!token) return json({ok:false,error:"Activation link is missing"},{status:400});
  const tokenHash=await sha256Hex(token);
  const caregiver=await env.DB.prepare("SELECT id,first_name,display_name,city,state,zip,role,shift_preferences,desired_wage,travel_distance_miles,transportation,willing_to_drive,work_status FROM caregivers WHERE activation_token_hash=? AND source='legacy_carekoya' LIMIT 1").bind(tokenHash).first<Record<string,unknown>>();
  if(!caregiver) return json({ok:false,error:"This activation link is invalid or has already been used"},{status:404});
  await env.DB.prepare("UPDATE caregivers SET activation_opened_at=COALESCE(activation_opened_at,CURRENT_TIMESTAMP),updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(caregiver.id).run();
  return json({ok:true,caregiver:{
    firstName:caregiver.first_name||clean(caregiver.display_name).split(/\s+/)[0]||"there",
    city:caregiver.city,state:caregiver.state,zip:caregiver.zip,role:caregiver.role,
    shifts:caregiver.shift_preferences,desiredWage:caregiver.desired_wage,
    travelMiles:caregiver.travel_distance_miles,transportation:caregiver.transportation,
    willingToDrive:!!caregiver.willing_to_drive,workStatus:caregiver.work_status
  }});
}

async function completeActivation(request:Request,env:Env){
  if(!env.DB) return json({ok:false,error:"Database not configured"},{status:503});
  const data=await readJson(request);
  const token=clean(data?.token,200);
  const workStatus=clean(data?.workStatus,40);
  const allowed=["actively_looking","not_looking","maybe_later"];
  if(!token||!allowed.includes(workStatus)) return json({ok:false,error:"Choose your current work status"},{status:400});
  const tokenHash=await sha256Hex(token);
  const caregiver=await env.DB.prepare("SELECT id FROM caregivers WHERE activation_token_hash=? AND source='legacy_carekoya' LIMIT 1").bind(tokenHash).first<{id:string}>();
  if(!caregiver) return json({ok:false,error:"This activation link is invalid or has already been used"},{status:404});
  const role=clean(data?.role,80)||"Caregiver";
  const city=clean(data?.city,120)||null;
  const state=clean(data?.state,80)||null;
  const zip=clean(data?.zip,20)||null;
  const shifts=clean(data?.shifts,500)||null;
  const desiredWage=clean(data?.desiredWage,80)||null;
  const transportation=clean(data?.transportation,80)||null;
  const travelMiles=Number(data?.travelMiles||0)||null;
  const active=workStatus==="actively_looking"?1:0;
  await env.DB.prepare("UPDATE caregivers SET role=?,city=?,state=?,zip=?,shift_preferences=?,desired_wage=?,transportation=?,travel_distance_miles=?,work_status=?,last_confirmed_at=CURRENT_TIMESTAMP,activation_completed_at=CURRENT_TIMESTAMP,activation_token_hash=NULL,is_active=?,updated_at=CURRENT_TIMESTAMP WHERE id=?")
    .bind(role,city,state,zip,shifts,desiredWage,transportation,travelMiles,workStatus,active,caregiver.id).run();
  await env.DB.prepare("INSERT INTO availability_events (id,caregiver_id,status,shift_preferences,desired_wage,travel_distance_miles,source,confirmed_at) VALUES (?,?,?,?,?,?,'caregiver_reactivation',CURRENT_TIMESTAMP)")
    .bind(crypto.randomUUID(),caregiver.id,workStatus,shifts,desiredWage,travelMiles).run();
  return json({ok:true,status:workStatus});
}


/** Each summary run leaves a row in outreach_runs (kind job_summaries), so a run that stalls or fails is visible. */
async function recordedSummaryRun(env:Env,cron:string|undefined){
  if(!env.DB)return;
  const id=crypto.randomUUID();
  await env.DB.prepare("INSERT INTO outreach_runs(id,kind,trigger,note) VALUES (?,'job_summaries',?,'started')").bind(id,String(cron||'')).run().catch(()=>null);
  try{
    const r=await summarizeJobsBatch(env,100);
    await env.DB.prepare("UPDATE outreach_runs SET attempted=?,sent=?,failed=?,note='finished' WHERE id=?").bind(r.attempted,r.summarized,r.failed,id).run();
  }catch(error){
    await env.DB.prepare("UPDATE outreach_runs SET note=? WHERE id=?").bind(('error: '+(error instanceof Error?error.message:String(error))).slice(0,300),id).run().catch(()=>null);
  }
}

async function handleRequest(request:Request,env:Env,ctx?:WorkerCtx):Promise<Response>{
    const url=new URL(request.url);
    // One canonical host: www and any other alias get a permanent redirect for reads.
    if(url.hostname==="www.carejoys.com"&&(request.method==="GET"||request.method==="HEAD")){
      url.hostname="carejoys.com";
      return Response.redirect(url.toString(),301);
    }
    if(request.method==="GET"&&url.pathname==="/sitemap.xml") return careJoysSitemap(env);
    const childSitemap=request.method==="GET"?url.pathname.match(/^\/sitemaps\/([a-z0-9-]+)\.xml$/):null;
    if(childSitemap){const res=await careJoysChildSitemap(env,childSitemap[1]);if(res)return res;}
    if(request.method==="GET"&&url.pathname==="/robots.txt") return careJoysRobots();
    if(request.method==="GET"&&url.pathname.endsWith(".txt")){const keyFile=indexNowKeyResponse(env,url.pathname);if(keyFile)return keyFile;}
    if(request.method==="GET"&&url.pathname==="/llms.txt") return careJoysLlms();
    // Short links in texts: carejoys.com/r/<code> opens the invitation.
    const textLink=request.method==="GET"?url.pathname.match(/^\/r\/([^/]+)$/):null;
    if(textLink) return responseLinkRedirect(textLink[1]);
    if(url.pathname===MCP_PATH) return handleMcp(request,env);
    if(request.method==="GET"&&(url.pathname==="/.well-known/mcp/server-card.json"||url.pathname==="/.well-known/mcp.json"))
      return json(mcpServerCard(),{headers:{"cache-control":"public,max-age=3600","access-control-allow-origin":"*"}});
    // A busy or locked database (e.g. during a bulk import) must not take the site down; serve the plain app shell instead.
    const seoResponse=await publicSeoPage(request,url,env).catch(err=>{console.error("seo page failed",err);return null;});
    if(seoResponse)return seoResponse;
    if(url.pathname==="/api/health") return handlePublicHealth(env);
    if(request.method==="GET"&&url.pathname==="/api/public/home-stats") return homeStatsResponse(env);
    // The business postal address (already printed in every outreach email) for the copyright-agent notice on /terms-of-service.
    if(request.method==="GET"&&url.pathname==="/api/public/legal-contact") return json({mailingAddress:(env.MAILING_ADDRESS||"").replace(/\s+/g," ").trim().slice(0,200)},{headers:{"cache-control":"public,max-age=3600"}});
    if(request.method==="GET"&&url.pathname==="/api/public/job-preview") return previewPublicJobs(url,env,request);
    if(request.method==="POST"&&url.pathname==="/api/public/job-alerts") return rejectCrossSiteWrite(request)||handleJobAlertSignup(request,env);
    if(request.method==="GET"&&url.pathname==="/api/public/job-alerts/confirm") return handleJobAlertConfirm(url,env);
    if(url.pathname==="/api/unsubscribe"&&(request.method==="GET"||request.method==="POST")) return handleUnsubscribe(request,env.DB);
    // An agency's past applicant answering the "still looking?" email (src/applicantReactivation.ts).
    if(url.pathname==="/still-looking"&&request.method==="GET") return handleStillLooking(request,env);
    if(url.pathname==="/application-followup"&&request.method==="GET") return handleApplicationFollowup(request,env);
    if(url.pathname==="/application-followup"&&request.method==="POST"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return handleApplicationFollowup(request,env); }
    if(url.pathname==="/still-looking"&&request.method==="POST"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return handleStillLooking(request,env); }
    // Someone applying to an agency through a referrer's link (src/applicantReferrals.ts).
    const referralLink=url.pathname.match(/^\/refer\/([a-z0-9]{6,40})\/?$/i);
    if(referralLink&&request.method==="GET") return handleReferral(request,env,referralLink[1]);
    if(referralLink&&request.method==="POST"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return handleReferral(request,env,referralLink[1]); }
    if(request.method==="POST"&&url.pathname==="/api/events"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return recordAnalyticsEvent(request,env); }
    if(request.method==="POST"&&url.pathname==="/api/client-errors"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return recordClientError(request,env); }

    if(url.pathname==="/api/me"||url.pathname.startsWith("/api/me/")){
      if(request.method==="POST"){const cross=rejectCrossSiteWrite(request);if(cross)return cross;}
      const identity=await caregiverAuthIdentity(request,env);
      if(request.method==="GET"&&url.pathname==="/api/me") return getCaregiverDashboard(env,identity);
      if(request.method==="POST"&&url.pathname==="/api/me/worker-activity")return recordWorkerJobActivity(request,env,identity);
      if(url.pathname==="/api/me/job-alerts"&&(request.method==="GET"||request.method==="POST")) return caregiverAlertSettings(request,env,identity);
      if(request.method==="POST"&&url.pathname==="/api/me/availability") return updateCaregiverAvailability(request,env,identity);
      if(url.pathname==="/api/me/resume") return handleMyResume(request,env,identity);
      if(url.pathname==="/api/me/photo") return handleMyPhoto(request,env,identity);
      const meVideo=url.pathname.match(/^\/api\/me\/video(?:\/(upload|complete|delete))?$/);
      if(meVideo){
        if(!identity)return json({ok:false,error:"Sign in required"},{status:401});
        if(!env.DB)return json({ok:false,error:"Database not configured"},{status:503});
        const caregiverId=await caregiverForIdentity(env,identity);
        if(!caregiverId)return json({ok:false,error:"No caregiver profile yet"},{status:404});
        return handleMyVideo(request,env,caregiverId,meVideo[1]||"");
      }
      if(request.method==="POST"&&url.pathname==="/api/me/auto-apply") return updateAutoApply(request,env,identity);
      if(request.method==="POST"&&url.pathname==="/api/me/apply-agent/continue") return continueApplyAgent(request,env,identity);
      const meAgent=url.pathname.match(/^\/api\/me\/apply-agent\/([^/]+)$/);
      if(request.method==="POST"&&meAgent) return startApplyAgent(env,identity,decodeURIComponent(meAgent[1]));
      const meApply=url.pathname.match(/^\/api\/me\/apply\/([^/]+)$/);
      if(request.method==="POST"&&meApply) return applyWithProfile(env,identity,decodeURIComponent(meApply[1]));
      if(request.method==="GET"&&url.pathname==="/api/me/employer-view") return myEmployerView(env,identity);
      if(request.method==="POST"&&url.pathname==="/api/me/invite-pause") return updateInvitePause(request,env,identity);
      if(url.pathname==="/api/me/public-listing"&&(request.method==="GET"||request.method==="POST")) return myPublicListing(request,env,identity);
      if(request.method==="POST"&&url.pathname==="/api/me/hidden-agencies") return updateHiddenAgency(request,env,identity);
      if(request.method==="GET"&&url.pathname==="/api/me/agency-search") return searchAgenciesToHide(url,env,identity);
      if(request.method==="POST"&&url.pathname==="/api/me/profile") return updateCaregiverProfile(request,env,identity,(id)=>matchCaregiverToOpenings(env,id,"caregiver_profile"));
      if(request.method==="POST"&&url.pathname==="/api/me/preferences") return updateCaregiverPreferences(request,env,identity,(id)=>matchCaregiverToOpenings(env,id,"caregiver_dashboard"));
      const invite=url.pathname.match(/^\/api\/me\/invites\/([^/]+)\/(respond|book)$/);
      if(request.method==="POST"&&invite) return invite[2]==="respond"?respondToInvite(request,env,identity,decodeURIComponent(invite[1])):bookInviteInterview(request,env,identity,decodeURIComponent(invite[1]));
      return json({ok:false,error:"Not found"},{status:404});
    }

    if(request.method==="POST"&&url.pathname==="/api/stripe/webhook") return handleStripeWebhook(request,env);
    if(url.pathname===SMS_INBOUND_PATH) return handleCareJoysSmsInbound(request,env);
    if(url.pathname===SMS_STATUS_PATH) return handleCareJoysSmsStatus(request,env);
    if(request.method==="GET"&&url.pathname==="/api/billing") return billingStatus(request,env);
    if(request.method==="POST"&&(url.pathname==="/api/billing/checkout"||url.pathname==="/api/billing/portal")){
      const cross=rejectCrossSiteWrite(request);if(cross)return cross;
      return url.pathname.endsWith("/checkout")?createCheckout(request,env):createPortal(request,env);
    }
    if(request.method==="POST"&&url.pathname==="/api/admin/auth/request"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return requestAdminMagicLink(request,env); }
    if(url.pathname.startsWith("/api/admin/")||url.pathname==="/api/activation-stats"){
      if(request.method==="POST"){const cross=rejectCrossSiteWrite(request);if(cross)return cross;}
      const admin=await adminFromRequest(request,env);
      if(!admin) return json({ok:false,error:"Admin sign-in required"},{status:401});
      if(!env.DB) return json({ok:false,error:"Database not configured"},{status:503});
      if(request.method==="GET"&&url.pathname==="/api/admin/session") return json({ok:true,admin});
      if(request.method==="GET"&&url.pathname==="/api/admin/health") return handleHealth(env);
      if(request.method==="GET"&&url.pathname==="/api/admin/clarity") return json({ok:true,...await clarityInsights(env,Number(url.searchParams.get("days"))||30)});
      if(request.method==="POST"&&url.pathname==="/api/admin/clarity/pull") return json(await pullClarityInsights(env,{force:true}));
      if(request.method==="GET"&&url.pathname==="/api/admin/monitoring") return monitoringReport(env);
      if(request.method==="GET"&&url.pathname==="/api/activation-stats") return activationStats(env);
      if(request.method==="GET"&&url.pathname==="/api/admin/overview"){
        const [funnel,outreach,employers]=await Promise.all([adminFunnel(env,clean(url.searchParams.get("window"),10)||"30"),outreachStatus(env),adminEmployers(env)]);
        return json({ok:true,admin,funnel,outreach,employers});
      }
      const approve=url.pathname.match(/^\/api\/admin\/employers\/([^/]+)\/approve$/);
      if(request.method==="POST"&&approve) return approveEmployer(env,decodeURIComponent(approve[1]),admin.email||"admin_token");
      if(request.method==="POST"&&url.pathname==="/api/admin/outreach/run") return runAdminOutreach(request,env);
      if(request.method==="POST"&&url.pathname==="/api/admin/outreach/test") return sendAdminOutreachTest(request,env,admin);
      if(request.method==="POST"&&url.pathname==="/api/admin/agency-test") return sendAdminAgencyTest(request,env,admin);
      if(request.method==="GET"&&url.pathname==="/api/admin/job-sites") return adminJobSites(env);
      if(request.method==="POST"&&url.pathname==="/api/admin/apply-test") return adminApplyTest(request,env);
      if(request.method==="GET"&&url.pathname==="/api/admin/agencies") return adminAgencySearch(env,url.searchParams.get("q")||"");
      if(request.method==="GET"&&url.pathname==="/api/admin/videos") return adminIntroVideos(env);
      if(request.method==="GET"&&url.pathname==="/api/admin/sms") return adminSmsReport(env);
      // Replies to hello@ recorded by the email() handler below (src/inboundEmail.ts).
      if(request.method==="GET"&&url.pathname==="/api/admin/inbox") return adminInbox(env,url);
      const inboxItem=url.pathname.match(/^\/api\/admin\/inbox\/([^/]+)$/);
      if(request.method==="POST"&&inboxItem) return adminInboxUpdate(request,env,decodeURIComponent(inboxItem[1]));
      // Rebecca's replies and new emails, sent from rebecca@ by the Worker (src/adminMail.ts).
      if(request.method==="GET"&&url.pathname==="/api/admin/mail") return adminMail(env);
      if(request.method==="GET"&&url.pathname==="/api/admin/conversations") return adminConversations(env);
      if(request.method==="POST"&&url.pathname==="/api/admin/conversations/status") return adminConversationStatus(request,env);
      if(request.method==="POST"&&url.pathname==="/api/admin/mail/drafts") return adminSaveDraft(request,env);
      if(request.method==="POST"&&url.pathname==="/api/admin/mail/send") return adminSendMail(request,env);
      if(request.method==="POST"&&url.pathname==="/api/admin/agency-setup") return adminAgencySetup(request,env);
      if(request.method==="POST"&&url.pathname==="/api/admin/reply-yes/test"){
        const to=(admin.email||"").toLowerCase();
        if(!to.includes("@"))return json({ok:false,error:"No admin email to send the test to"},{status:400});
        try{return json({ok:true,result:await sendReplyYesTest(env,to)})}
        catch(error){return json({ok:false,error:error instanceof Error?error.message:"Test send failed"},{status:502})}
      }
      if(request.method==="POST"&&url.pathname==="/api/admin/sms/test") return adminSmsTest(request,env,admin.email);
      // An agency's own applicants, worked by CareJoys for the operated service (src/applicants.ts).
      if(url.pathname==="/api/admin/applicant-screening"&&(request.method==="GET"||request.method==="POST")) return adminScreening(request,env,admin.email);
      if(url.pathname==="/api/admin/applicant-reactivation"&&(request.method==="GET"||request.method==="POST")) return adminApplicantReactivation(request,env,admin.email);
      if(url.pathname==="/api/admin/applicant-referrers"&&(request.method==="GET"||request.method==="POST")) return adminReferrers(request,env,admin.email);
      const referralReward=url.pathname.match(/^\/api\/admin\/applicant-referral-rewards\/([^/]+)$/);
      if(referralReward&&request.method==="POST") return adminReferralReward(request,env,admin.email,decodeURIComponent(referralReward[1]));
      const adminBooking=url.pathname.match(/^\/api\/admin\/applicants\/([^/]+)\/booking-link$/);
      if(adminBooking&&request.method==="POST") return adminBookingLink(request,env,decodeURIComponent(adminBooking[1]));
      const adminApplicant=url.pathname.match(/^\/api\/admin\/applicants(?:\/([^/]+))?$/);
      if(adminApplicant&&(request.method==="GET"&&!adminApplicant[1]||request.method==="POST")) return adminApplicants(request,env,admin.email,decodeURIComponent(adminApplicant[1]||""));
      const videoReview=url.pathname.match(/^\/api\/admin\/videos\/([^/]+)\/(approve|reject)$/);
      if(request.method==="POST"&&videoReview) return reviewIntroVideo(env,decodeURIComponent(videoReview[1]),videoReview[2] as "approve"|"reject",admin.email||"admin_token");
      return json({ok:false,error:"Not found"},{status:404});
    }
    if(request.method==="GET"&&url.pathname==="/api/public/agency-demand-summary") return handleAgencyDemandSummary(env);
    if(request.method==="GET"&&url.pathname==="/api/config") return publicConfig(env,googleSignInConfigured(env));
    if(request.method==="POST"&&url.pathname==="/api/auth/request") return requestEmployerMagicLink(request,env);
    if(request.method==="POST"&&url.pathname==="/api/auth/verify") return verifyEmployerMagicLink(request,env,(employerId,intake)=>applyPendingEmployerIntake(env,employerId,intake),employerId=>employerAccountCookie(env,employerId));
    if(request.method==="GET"&&url.pathname==="/api/session") return hiringSession(request,env);
    if(request.method==="POST"&&url.pathname==="/api/login/request"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return requestLogin(request,env); }
    if(request.method==="POST"&&url.pathname==="/api/login/verify"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return verifyLogin(request,env); }
    if(request.method==="POST"&&url.pathname==="/api/login/code"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return verifyTestCode(request,env); }
    if(request.method==="GET"&&url.pathname==="/api/account") return accountStatus(request,env);
    if(request.method==="POST"&&url.pathname==="/api/account/last-dashboard"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return saveLastDashboard(request,env); }
    if(request.method==="POST"&&url.pathname==="/api/account/close"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return closeAccountSide(request,env); }
    if(request.method==="GET"&&url.pathname==="/api/auth/google/start") return startGoogleSignIn(request,env);
    if(request.method==="GET"&&url.pathname==="/api/auth/google/callback") return finishGoogleSignIn(request,env);
    // Signing out anywhere signs this browser out of CareJoys entirely, whichever dashboard it was on.
    if(request.method==="POST"&&(url.pathname==="/api/logout"||url.pathname==="/api/auth/logout")){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return logoutEverywhere(request,env); }
    if(request.method==="POST"&&url.pathname==="/api/employers") return handleEmployer(request,env);
    if(request.method==="POST"&&url.pathname==="/api/caregivers") return handleCaregiver(request,env);
    if(request.method==="POST"&&url.pathname==="/api/caregiver-resume") return handleCaregiverResume(request,env,ctx);
    const quickApplyMatch=url.pathname.match(/^\/api\/apply\/([^/]+)$/);
    if(request.method==="POST"&&quickApplyMatch){
      const cross=rejectCrossSiteWrite(request);if(cross)return cross;
      return quickApply(request,env,decodeURIComponent(quickApplyMatch[1]),await caregiverAuthIdentity(request,env),{
        newProfile:async(id,data)=>{
          await linkWorkerSignup(env,id,data.funnelVisitorId);
          await runAfterResponse(ctx,scoreCaregiverAgainstAgencies(env,id).then(()=>matchCaregiverToOpenings(env,id,"quick_apply")));
        },
        issueTokens:async id=>({profilePhotoToken:await issueCaregiverProfilePhotoToken(env,id),resumeUploadToken:await issueCaregiverProfilePhotoToken(env,id,'resume_upload')})
      });
    }
    if(request.method==="POST"&&url.pathname==="/api/apply-interview"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return bookApplyInterview(request,env); }
    if(request.method==="GET"&&url.pathname==="/api/public/caregiver-jobs") return getPublicCaregiverJobs(url,env);
    if(request.method==="GET"&&url.pathname==="/api/public/jobs-hub") return getJobsHub(url,env);
    if(request.method==="GET"&&url.pathname==="/api/public/jobs-national") return getNationalJobs(url,env);
    if(request.method==="GET"&&url.pathname==="/api/public/caregivers") return getPublicCaregivers(url,env);
    const publicCaregiverPhotoMatch=url.pathname.match(/^\/api\/public\/caregivers\/([^/]+)\/photo$/);
    if(request.method==="GET"&&publicCaregiverPhotoMatch) return publicCaregiverPhoto(env,decodeURIComponent(publicCaregiverPhotoMatch[1]));
    const publicCaregiverMatch=url.pathname.match(/^\/api\/public\/caregivers\/([^/]+)$/);
    if(request.method==="GET"&&publicCaregiverMatch) return getPublicCaregiver(env,decodeURIComponent(publicCaregiverMatch[1]));
    if(request.method==="GET"&&url.pathname==="/api/still-looking") return answerStillLooking(url,env);
    let publicJobContext=url.pathname.match(/^\/api\/public\/caregiver-jobs\/([^/]+)\/context$/);
    if(request.method==="GET"&&publicJobContext) return getPublicJobContext(decodeURIComponent(publicJobContext[1]),env);
    const applyFormMatch=url.pathname.match(/^\/api\/public\/caregiver-jobs\/([^/]+)\/apply-form$/);
    if(request.method==="GET"&&applyFormMatch) return getApplyForm(url,env,decodeURIComponent(applyFormMatch[1]));
    let publicJob=url.pathname.match(/^\/api\/public\/caregiver-jobs\/([^/]+)$/);
    if(request.method==="GET"&&publicJob) return getPublicCaregiverJob(decodeURIComponent(publicJob[1]),env);
    let publicJobApply=url.pathname.match(/^\/api\/public\/caregiver-jobs\/([^/]+)\/apply$/);
    if(request.method==="POST"&&publicJobApply) return handlePublicJobApply(request,env,decodeURIComponent(publicJobApply[1]));
    let publicJobInterest=url.pathname.match(/^\/api\/public\/caregiver-jobs\/([^/]+)\/interest$/);
    if(request.method==="POST"&&publicJobInterest){
      const cross=rejectCrossSiteWrite(request);if(cross)return cross;
      return sendProfileFromJobPage(request,env,decodeURIComponent(publicJobInterest[1]),await caregiverAuthIdentity(request,env));
    }
    if(request.method==="GET"&&url.pathname==="/api/interest-confirm") return getInterestConfirmation(url,env);
    if(request.method==="POST"&&url.pathname==="/api/interest-confirm"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return confirmInterestRequest(request,env); }
    const caregiverResumeFile=url.pathname.match(/^\/api\/caregivers\/([^/]+)\/resume-file$/);
    if(request.method==="POST"&&caregiverResumeFile){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return handleCaregiverResumeFile(request,env,decodeURIComponent(caregiverResumeFile[1])); }
    const caregiverVideo=url.pathname.match(/^\/api\/caregivers\/([^/]+)\/video$/);
    if(request.method==="GET"&&caregiverVideo){
      if(!env.DB)return json({ok:false,error:"Database not configured"},{status:503});
      const employer=await approvedEmployer(request,env);
      if(employer instanceof Response)return employer;
      return employerIntroVideo(env,decodeURIComponent(caregiverVideo[1]));
    }
    let caregiverPhoto=url.pathname.match(/^\/api\/caregivers\/([^/]+)\/photo$/);
    if((request.method==="GET"||request.method==="POST")&&caregiverPhoto){
      if(request.method==="POST"){const cross=rejectCrossSiteWrite(request);if(cross)return cross;}
      return handleCaregiverProfilePhoto(request,env,decodeURIComponent(caregiverPhoto[1]));
    }
    if(request.method==="POST"&&url.pathname==="/api/schools") return handleSchool(request,env);
    const widgetFeed=url.pathname.match(/^\/api\/public\/agency-jobs\/([^/]+)$/);
    if(widgetFeed&&(request.method==="GET"||request.method==="OPTIONS")) return agencyJobsFeed(request,env,decodeURIComponent(widgetFeed[1]));
    if(request.method==="GET"&&url.pathname==="/api/public/training-programs") return listPublicTrainingPrograms(url,env);
    if(request.method==="GET"&&url.pathname==="/api/public/gna-jobs") return getGnaJobs(url,env);
    if(request.method==="GET"&&url.pathname==="/api/public/cna-classes") return getCnaClasses(url,env);
    let trainingOrg=url.pathname.match(/^\/api\/public\/training-organization\/([^/]+)$/);
    if(request.method==="GET"&&trainingOrg) return publicTrainingOrganization(decodeURIComponent(trainingOrg[1]),env);
    let schoolProgram=url.pathname.match(/^\/api\/school\/program\/([^/]+)$/);
    if(request.method==="GET"&&schoolProgram) return publicSchoolProgram(decodeURIComponent(schoolProgram[1]),env);
    if(request.method==="POST"&&url.pathname==="/api/school/claim/request"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return requestSchoolAccess(request,env); }
    if(request.method==="POST"&&url.pathname==="/api/school/auth/verify"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return verifySchoolMagic(request,env); }
    if(request.method==="GET"&&url.pathname==="/api/school/dashboard") return schoolDashboard(request,env);
    if(request.method==="POST"&&url.pathname==="/api/school/cohorts"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return createSchoolCohort(request,env); }
    if(request.method==="POST"&&url.pathname==="/api/school/logout"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return schoolLogout(request,env); }
    let publicEmployer=url.pathname.match(/^\/api\/public\/employer\/([^/]+)$/);
    if(request.method==="GET"&&publicEmployer){
      const profile=await loadEmployerProfile(env,decodeURIComponent(publicEmployer[1]));
      return profile?json({ok:true,employer:profile}):json({ok:false,error:"This employer page isn’t available."},{status:404});
    }
    let publicProgram=url.pathname.match(/^\/api\/public\/training-program\/([^/]+)$/);
    if(request.method==="GET"&&publicProgram) return getPublicTrainingProgram(decodeURIComponent(publicProgram[1]),env);
    if(request.method==="GET"&&url.pathname==="/api/candidates"){
      const employer=await approvedEmployer(request,env);
      if(employer instanceof Response)return employer;
      return searchCandidates(url,env,String(employer.id));
    }
    let talentAlert=url.pathname.match(/^\/api\/talent-alerts(?:\/([^/]+))?$/);
    if(talentAlert&&(request.method==="GET"||request.method==="POST"||(request.method==="DELETE"&&talentAlert[1]))){
      if(request.method!=="GET"){const cross=rejectCrossSiteWrite(request);if(cross)return cross;}
      const employer=await approvedEmployer(request,env);
      if(employer instanceof Response)return employer;
      return talentAlerts(request,env,String(employer.id),talentAlert[1]?decodeURIComponent(talentAlert[1]):undefined);
    }
    if(request.method==="GET"&&url.pathname==="/talent-alert/off")return turnOffTalentAlert(url,env);
    let talentId=url.pathname.match(/^\/api\/candidates\/([^/]+)$/);
    if(request.method==="GET"&&talentId){
      const employer=await approvedEmployer(request,env);
      if(employer instanceof Response)return employer;
      return talentProfile(decodeURIComponent(talentId[1]),url,env,String(employer.id));
    }
    if(request.method==="GET"&&url.pathname==="/api/activate") return getActivation(url,env);
    if(request.method==="POST"&&url.pathname==="/api/activate") return completeActivation(request,env);
    // An agency's own applicant picking an interview time from a booking link (src/applicantBooking.ts).
    if(request.method==="GET"&&url.pathname==="/api/applicant-booking") return applicantBookingView(env,url);
    if(request.method==="POST"&&url.pathname==="/api/applicant-booking"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return applicantBookingSubmit(request,env); }
    if(request.method==="GET"&&url.pathname==="/api/respond") return getCandidateResponse(url,env);
    if(request.method==="POST"&&url.pathname==="/api/respond"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return submitCandidateResponse(request,env); }
    if(request.method==="GET"&&url.pathname==="/api/agency/teaser") return getAgencyTeaser(url,env);
    if(request.method==="GET"&&url.pathname==="/api/agency/search") return searchAgencies(url,env);
    if(request.method==="POST"&&url.pathname==="/api/agency/claim/start"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return startAgencyClaim(request,env); }
    if(request.method==="GET"&&url.pathname==="/api/agency/suggestions") return agencySuggestions(request,env);
    if(request.method==="GET"&&url.pathname==="/api/agency/jobs") return agencyJobs(request,env);
    let agencyJob=url.pathname.match(/^\/api\/agency\/jobs\/([^/]+)$/);
    if(request.method==="POST"&&agencyJob){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return updateAgencyJob(request,env,decodeURIComponent(agencyJob[1])); }
    if(request.method==="GET"&&url.pathname==="/api/public/pricing") return json({ok:true,freeContacts:freeContacts(env),callUrl:employerCallUrl(env)},{headers:{"cache-control":"public,max-age=3600"}});
    if(request.method==="GET"&&url.pathname==="/api/public/caregiver-supply") return getCaregiverSupply(url,env);
    if(request.method==="POST"&&url.pathname==="/api/agency/claim/request"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return requestAgencyClaim(request,env,(id)=>employerAccountCookie(env,id)); }
    if(request.method==="GET"&&url.pathname==="/api/agency/network") return getAgencyNetwork(request,env);
    if((request.method==="GET"||request.method==="PUT")&&url.pathname==="/api/agency/interview-hours"){
      if(request.method==="PUT"){const cross=rejectCrossSiteWrite(request);if(cross)return cross;}
      return handleInterviewHours(request,env);
    }
    if(request.method==="GET"&&url.pathname==="/api/agency/inbox") return getAgencyInbox(request,env,ids=>caregiverProfiles(env,ids));
    const inboxResume=url.pathname.match(/^\/api\/agency\/inbox\/([^/]+)\/resume$/);
    if(request.method==="GET"&&inboxResume) return agencyInterestResume(request,env,decodeURIComponent(inboxResume[1]));
    let inboxItem=url.pathname.match(/^\/api\/agency\/inbox\/([^/]+)$/);
    if(request.method==="POST"&&inboxItem){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return updateAgencyInterest(request,env,decodeURIComponent(inboxItem[1])); }
    if(request.method==="POST"&&url.pathname==="/api/agency/hiring-profile"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return updateAgencyHiringProfile(request,env,(employerId,openingId)=>matchOpening(employerId,openingId,env)); }
    // Workspace settings: emails, ATS forwarding, the agency's pitch, license checks and the export.
    if(url.pathname==="/api/workspace/settings"&&request.method==="GET") return getWorkspaceSettings(request,env);
    if(url.pathname==="/api/workspace/settings"&&request.method==="POST"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return saveWorkspaceSettings(request,env); }
    if(url.pathname==="/api/workspace/candidates.csv"&&request.method==="GET") return exportCandidatesCsv(request,env);
    // The agency's own applicants (Indeed, CareerPlug, past applicants): POST to the list imports a CSV, POST to one updates it.
    if(url.pathname==="/api/workspace/applicant-screening"&&request.method==="GET") return workspaceScreening(request,env);
    if(url.pathname==="/api/workspace/applicant-screening"&&request.method==="POST"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return workspaceScreening(request,env); }
    if(url.pathname==="/api/workspace/applicant-referrers"&&request.method==="GET") return workspaceReferrers(request,env);
    if(url.pathname==="/api/workspace/applicant-referrers"&&request.method==="POST"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return workspaceReferrers(request,env); }
    const workspaceBooking=url.pathname.match(/^\/api\/workspace\/applicants\/([^/]+)\/booking-link$/);
    if(workspaceBooking&&request.method==="POST"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return workspaceBookingLink(request,env,decodeURIComponent(workspaceBooking[1])); }
    const workspaceApplicant=url.pathname.match(/^\/api\/workspace\/applicants(?:\/([^/]+))?$/);
    if(workspaceApplicant&&request.method==="GET"&&!workspaceApplicant[1]) return workspaceApplicants(request,env);
    if(workspaceApplicant&&request.method==="POST"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return workspaceApplicants(request,env,decodeURIComponent(workspaceApplicant[1]||"")); }
    if(url.pathname==="/api/license-checks"&&request.method==="GET") return getLicenseChecks(request,env);
    const licenseCheck=url.pathname.match(/^\/api\/license-checks\/([^/]+)$/);
    if(licenseCheck&&request.method==="POST"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return saveLicenseCheck(request,env,decodeURIComponent(licenseCheck[1])); }
    if(request.method==="POST"&&url.pathname==="/api/respond/interview"){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return bookCandidateInterview(request,env); }

    if(url.pathname==="/api/email-templates"&&(request.method==="GET"||request.method==="POST")){
      if(request.method==="POST"){const cross=rejectCrossSiteWrite(request);if(cross)return cross;}
      return handleEmailTemplates(request,env);
    }
    const emailTemplate=url.pathname.match(/^\/api\/email-templates\/([^/]+)$/);
    if(request.method==="DELETE"&&emailTemplate){ const cross=rejectCrossSiteWrite(request);if(cross)return cross;return handleEmailTemplates(request,env,decodeURIComponent(emailTemplate[1])); }
    if(request.method==="GET"&&url.pathname==="/api/workspace"){
      const employer=await employerSession(request,env);
      if(!employer)return json({ok:false,error:"Sign in required"},{status:401});
      return getWorkspace(String(employer.id),env);
    }
    if(request.method==="POST"&&url.pathname==="/api/openings"){
      const cross=rejectCrossSiteWrite(request);if(cross)return cross;
      const employer=await employerSession(request,env);
      if(!employer)return json({ok:false,error:"Sign in required"},{status:401});
      return createOpening(String(employer.id),request,env);
    }
    let m=url.pathname.match(/^\/api\/openings\/([^/]+)\/match$/);
    if(request.method==="POST"&&m){
      const cross=rejectCrossSiteWrite(request);if(cross)return cross;
      const employer=await approvedEmployer(request,env);
      if(employer instanceof Response)return employer;
      return matchOpening(String(employer.id),m[1],env);
    }
    m=url.pathname.match(/^\/api\/openings\/([^/]+)$/);
    if(request.method==="PATCH"&&m){
      const cross=rejectCrossSiteWrite(request);if(cross)return cross;
      const employer=await employerSession(request,env);
      if(!employer)return json({ok:false,error:"Sign in required"},{status:401});
      return updateOpening(String(employer.id),decodeURIComponent(m[1]),request,env);
    }
    m=url.pathname.match(/^\/api\/openings\/([^/]+)\/candidates$/);
    if(request.method==="POST"&&m){
      const cross=rejectCrossSiteWrite(request);if(cross)return cross;
      const employer=await approvedEmployer(request,env);
      if(employer instanceof Response)return employer;
      return addTalentToOpening(request,env,String(employer.id),m[1]);
    }
    m=url.pathname.match(/^\/api\/openings\/([^/]+)\/contact$/);
    if(request.method==="POST"&&m){
      const cross=rejectCrossSiteWrite(request);if(cross)return cross;
      const employer=await approvedEmployer(request,env);
      if(employer instanceof Response)return employer;
      return contactMatches(request,env,String(employer.id),m[1]);
    }
    m=url.pathname.match(/^\/api\/openings\/([^/]+)\/interview-slots$/);
    if((request.method==="GET"||request.method==="POST")&&m){
      if(request.method==="POST"){const cross=rejectCrossSiteWrite(request);if(cross)return cross;}
      const employer=await employerSession(request,env);
      if(!employer)return json({ok:false,error:"Sign in required"},{status:401});
      return interviewSlots(request,env,String(employer.id),m[1]);
    }
    if(request.method==="GET"&&url.pathname==="/api/pipeline"){
      const employer=await approvedEmployer(request,env);
      if(employer instanceof Response)return employer;
      return getPipeline(String(employer.id),url,env);
    }
    m=url.pathname.match(/^\/api\/pipeline\/([^/]+)\/resume$/);
    if(request.method==="GET"&&m){
      const employer=await approvedEmployer(request,env);
      if(employer instanceof Response)return employer;
      return pipelineResume(String(employer.id),decodeURIComponent(m[1]),env);
    }
    m=url.pathname.match(/^\/api\/pipeline\/([^/]+)$/);
    if(request.method==="PATCH"&&m){
      const cross=rejectCrossSiteWrite(request);if(cross)return cross;
      const employer=await approvedEmployer(request,env);
      if(employer instanceof Response)return employer;
      return updatePipeline(String(employer.id),m[1],request,env);
    }

    if(url.pathname.startsWith("/api/")) return json({ok:false,error:"Not found"},{status:404});
    // Built files (/assets, /og, favicon) skip the Worker via wrangler.jsonc; anything else with an extension is a file request.
    if(/\.[a-z0-9]{2,5}$/i.test(url.pathname)) return env.ASSETS.fetch(request);
    // Every page route is handled above, so what is left is a real 404 rather than the homepage with a 200.
    return seoAsset(request,env,{status:404,title:"Page not found | CareJoys",description:"This page does not exist on CareJoys.",canonical:url.pathname,robots:"noindex,follow",
      snapshot:'<main><h1>Page not found</h1><p><a href="/">CareJoys home</a> · <a href="/caregiver-jobs">Caregiver jobs</a> · <a href="/hire-caregivers">Hire caregivers</a></p></main>'});
}

// CareJoys' own test addresses (test_logins, migrations/0063) have no mailbox: mail to them is dropped, never sent.
const TEST_MAILBOX=/^agency-test\d*@carejoys\.com$/i;
function withoutTestMail(env:Env):Env{
  const real=env.EMAIL;
  if(!real)return env;
  return {...env,EMAIL:{...real,send:async(message:Parameters<EmailBinding["send"]>[0])=>{
    const list=(Array.isArray(message.to)?message.to:[message.to]).filter(to=>!TEST_MAILBOX.test(String(to).trim()));
    if(!list.length)return {messageId:"test-account-skipped"};
    return real.send({...message,to:Array.isArray(message.to)?list:list[0]});
  }} as EmailBinding};
}

// Crawlers fetch the same public pages again and again, and every page runs D1 queries billed per row read (the home
// page and the jobs hubs read tens of thousands of rows each). Responses the code already marks public are kept at the
// edge for an hour for signed-out GETs to carejoys.com, so a repeat hit reads nothing. A request with a cookie goes
// straight through (the home page redirects signed-in visitors), and the browser still gets the response's own max-age.
const EDGE_CACHE_SECONDS=3600;
const EDGE_HOST=new URL(SEO_ORIGIN).hostname;
async function edgeCached(request:Request,ctx:WorkerCtx|undefined,handle:()=>Promise<Response>):Promise<Response>{
  const cache=(globalThis as unknown as {caches?:{default?:Cache}}).caches?.default;
  if(!cache||request.method!=="GET"||new URL(request.url).hostname!==EDGE_HOST||request.headers.has("cookie")||request.headers.has("authorization"))return handle();
  const hit=await cache.match(request).catch(()=>undefined);
  if(hit){
    const res=new Response(hit.body,hit);
    res.headers.set("cache-control",hit.headers.get("x-origin-cache-control")||"public,max-age=300");
    res.headers.delete("x-origin-cache-control");
    return res;
  }
  const response=await handle();
  const cacheControl=response.headers.get("cache-control")||"";
  if((response.status===200||response.status===404)&&/\bpublic\b/.test(cacheControl)&&!response.headers.has("set-cookie")){
    const stored=new Response(response.clone().body,response);
    stored.headers.set("cache-control","public,max-age="+EDGE_CACHE_SECONDS);
    stored.headers.set("x-origin-cache-control",cacheControl);
    const put=cache.put(request,stored).catch(()=>null);
    if(ctx)ctx.waitUntil(put);else await put;
  }
  return response;
}

export default {
  async fetch(request:Request,env:Env,ctx?:WorkerCtx):Promise<Response>{
    setMailingAddress(env.MAILING_ADDRESS);
    env=withoutTestMail(env);
    try{return await edgeCached(request,ctx,()=>handleRequest(request,env,ctx))}
    catch(error){
      // Still the runtime's own error page, but now the exception is on record and in the next alert email.
      await recordServerError(env,request,error);
      throw error;
    }
  },
  // Mail to hello@carejoys.com, once its Email Routing rule says "Send to a Worker": forwarded on, then recorded.
  async email(message:InboundEmailMessage,env:Env){
    setMailingAddress(env.MAILING_ADDRESS);
    const replyId=await handleInboundEmail(message,env);
    // A suggested answer for Rebecca in /admin Inbox; it never sends. The hourly run retries any that fail here.
    if(replyId)await draftWaitingReplies(env,1,replyId).catch(error=>console.error('reply drafts failed',error));
  },
  async scheduled(event:{cron?:string;scheduledTime?:number},env:Env,ctx:{waitUntil(promise:Promise<unknown>):void}){
    setMailingAddress(env.MAILING_ADDRESS);
    env=withoutTestMail(env);
    // Awaiting the work keeps the run alive for the cron's full 15 minutes; waitUntil records its outcome.
    const work=(async()=>{
      if(event.cron==="*/5 * * * *"){
        // Errors visitors' browsers reported since the last run, emailed at most every 30 minutes. First, because the crawl below can use up the run.
        await alertNewClientErrors(env).catch(error=>console.error('error alert failed',error));
        // Its own failures are recorded on the job row, so they never block the job crawler below.
        await runDataForSeoJobs(env).catch(()=>null);
        // Apply links of live jobs, oldest check first; a dead one comes down. Before the scanner, which can use up the run.
        await checkApplyLinksBatch(env,30).catch(error=>console.error('apply link check failed',error));
        // The one-time careers-page search through the short cities, on its own budget; a dozen searches a run.
        await lookupCareersPagesBoost(env).catch(error=>console.error('careers boost failed',error));
        // Only sites whose next look is due, picked through an index. D1 bills every row a query reads, and the
        // full ordered list (discoverAgencyJobsBatch) read ~330k rows a run, so that one runs hourly below.
        await discoverDueAgencyJobsBatch(env,48).catch(()=>null);
        return;
      }
      if(event.cron==="2,7,12,17,22,27,32,37,42,47,52,57 * * * *"){
        // CareJoys' own summary for each live job; the page shows nothing from the posting until one exists.
        // A run gets cut off after a few dozen jobs, so summaries run every five minutes.
        // Texts held overnight go out once the recipient's 8am arrives, plus interview reminders. No-op while SMS_ENABLED is off.
        await runCareJoysSmsJobs(env).catch(error=>console.error('sms jobs failed',error));
        await recordedSummaryRun(env,event.cron);
        return;
      }
      if(event.cron==="17 * * * *"){
        const hour=new Date(event.scheduledTime??Date.now());
        // Reply drafts missed when the mail arrived, then the morning "emails waiting" note (13:17 UTC, 9am Eastern in summer).
        await draftWaitingReplies(env).catch(error=>console.error('reply drafts failed',error));
        if(hour.getUTCHours()===13)await sendInboxDigest(env,hour).catch(error=>console.error('inbox digest failed',error));
        // Agency outreach goes first: the job scans below often run out the cron's time (or throw) before reaching it,
        // which skipped about half the hourly batches.
        // "Verify your agency needs" email to agencies whose jobs CareJoys lists (Rebecca approved 2026-10-06).
        // The daily cap is spread across the hourly runs so outreach never bursts past the shared email limit.
        // A failure here must not stop the scans either.
        if(String(env.AGENCY_HIRING_INVITES_ENABLED||'').toLowerCase()==='true')try{
          const cap=Math.max(0,Math.min(500,(Number(env.AGENCY_HIRING_INVITE_DAILY_CAP||60)||0)+outreachExtraToday(env.AGENCY_OUTREACH_EXTRA,hour)));
          const counts=await hiringInviteCounts(env);
          // The facility pilot goes first, as one daily batch; agency invites get what is left of this cap. Nothing sends until FACILITY_PILOT_ENABLED=true.
          let pilotToday=0;
          if(String(env.FACILITY_PILOT_ENABLED||'').toLowerCase()==='true'){
            const pilot=await facilityPilotCounts(env);
            const sent=await sendFacilityPilotInvites(env,hour.getUTCHours()>=FACILITY_PILOT_UTC_HOUR?FACILITY_PILOT_DAILY_BATCH-pilot.today:0,pilot.total===0?'hello@carejoys.com':'').catch(()=>null);
            pilotToday=pilot.today+(sent?.sent||0);
          }
          const resent=await hiringReinviteCounts(env);
          const replyYes=await replyYesCounts(env);
          const left=cap-counts.today-resent.today-replyYes.today-pilotToday;
          // US working hours only, so the day's cap lands while agencies read mail (src/replyYesOutreach.ts).
          const slice=outreachSlice(cap,hour.getUTCHours(),left);
          if(String(env.AGENCY_OUTREACH_EMAIL||'').toLowerCase()==='reply_yes'){
            // Rebecca's plain-text reply-yes note replaces the styled invite (2026-10-22). It waits for rebecca@'s routing rule.
            if(replyYes.routingLive&&slice>0)await sendReplyYesBatch(env,Math.min(slice,left)).catch(error=>console.error('reply-yes outreach failed',error));
          }else{
            // Re-sends of the new copy to agencies that got the old one come first, out of the same daily cap, while AGENCY_HIRING_REINVITE is set.
            const again=slice>0?await sendAgencyHiringReinvites(env,Math.min(slice,left),env.AGENCY_HIRING_REINVITE||'').catch(()=>null):null;
            if(slice>0)await sendAgencyHiringInvites(env,Math.min(slice,left-(again?.sent||0)),counts.total===0?'hello@carejoys.com':'').catch(()=>null);
          }
        }catch(error){console.error('agency outreach failed',error)}
        // New sites (never scanned) first, then sites that failed three days ago. Both read every organization or
        // scan row, so they run hourly rather than every five minutes.
        // One look at the Contact and About pages of agencies crawled before those pages were read, before the scans can run out the time.
        await recheckAgencyEmailBatch(env,60).catch(error=>console.error('agency email recheck failed',error));
        // Paid careers-page searches for agencies the scanner found nothing for, capped per day; their scans follow below. Before the
        // shared-posting sweep, which can use up the run while its backlog lasts.
        await lookupCareersPagesBatch(env).catch(error=>console.error('careers lookup failed',error));
        // One page per posting: copies of a chain posting saved under each of its facilities come down, before the scans run out the time.
        await reconcileSharedPostingsBatch(env,150).catch(error=>console.error('shared posting sweep failed',error));
        await discoverAgencyJobsBatch(env,48).catch(()=>null);
        await retryFailedAgencyJobSourcesBatch(env,24).catch(()=>null);
        await enrichAgencyBatch(env,30);
        // Rescoring reads every organization against every caregiver (~1.4M D1 rows); a new caregiver is scored on
        // sign-up (scoreCaregiverAgainstAgencies), so every six hours is enough.
        if(hour.getUTCHours()%6===0)await scoreAgencyMatches(env);
        await notifyAgenciesOfInterestsBatch(env,20);
        // One reminder per unanswered invitation and one nudge per interested caregiver left waiting, both after 2 days.
        await sendHiringFollowups(env).catch(error=>console.error('hiring follow-ups failed',error));
        await sendSchoolPlacementInvites(env).catch(error=>console.error('school outreach failed',error));
        // One "post your first job" email to agencies that claimed two days ago without posting. Only claims since FIRST_JOB_NUDGE_SINCE.
        await sendFirstJobNudges(env).catch(error=>console.error('first job nudge failed',error));
        // "What happened?" to agency and caregiver a week after an emailed application. No-op while APPLICATION_FOLLOWUP_ENABLED is off.
        await sendApplicationFollowups(env).catch(error=>console.error('application follow-ups failed',error));
        // Candidates to agencies' ATS inboxes, then the morning digest, (on the 1st) last month's results and (Mondays) the applicant report.
        await forwardToAts(env).catch(error=>console.error('ats forward failed',error));
        // Auto-apply for caregivers who switched it on. No-op while AUTO_APPLY_ENABLED is off.
        await runAutoApply(env).catch(error=>console.error('auto-apply failed',error));
        if(hour.getUTCHours()===DIGEST_UTC_HOUR){
          await refreshPostedJobs(env.DB!).catch(error=>console.error('posted job refresh failed',error));
          await sendDailyDigests(env).catch(error=>console.error('daily digest failed',error));
          await sendMonthlyResults(env,hour).catch(error=>console.error('monthly results failed',error));
          await sendWeeklyApplicantReports(env,hour).catch(error=>console.error('weekly applicant report failed',error));
        }
        return;
      }
      if(event.cron==="41 15 * * *"){
        // The last 24 hours of Clarity insights into D1. No-op until CLARITY_API_TOKEN is set.
        await pullClarityInsights(env).catch(()=>null);
        // Funnel alarm: emails only when a step dropped to zero though its traffic said some were due, or Clarity saw broken clicks.
        await runDailyMonitor(env).catch(error=>console.error('daily monitor failed',error));
        // New and closed job pages in SEARCH_PING_STATES, announced to Google (once GOOGLE_INDEXING_KEY is set) and IndexNow.
        await runSearchPings(env).catch(error=>console.error('search pings failed',error));
        // Caregiver reactivation + agency teasers, capped per day. No-op unless OUTREACH_ENABLED=true.
        // School introductions have a separate enabled flag and cap on the hourly cron.
        await runScheduledOutreach(env);
        // One reminder to legacy caregivers who never confirmed (Rebecca approved 2026-10-08). Each person gets it once.
        await runReactivationReminders(env).catch(()=>null);
        await sendWeeklyJobDigests(env,50).catch(error=>console.error("job digest failed",error));
        // Email-and-ZIP job alerts from job and city pages: confirmed signups only, at most weekly, only when there are new jobs.
        await sendJobAlerts(env,100).catch(error=>console.error("job alerts failed",error));
        // Saved Find caregivers searches: one email per search when new caregivers nearby match it.
        await sendTalentAlerts(env).catch(error=>console.error("talent alerts failed",error));
        // "Still looking?" to caregivers on the public directory, two weeks after they last confirmed.
        await sendStillLookingEmails(env,50).catch(error=>console.error("still looking emails failed",error));
        // Clean-ups for rows saved before a rule changed. Each reads all of caregiver_jobs, so once a day, not every five minutes; last, since
        // recovering rejected jobs re-fetches their pages.
        await normalizeExistingJobsBatch(env,100).catch(()=>null);
        await repairJobPayBatch(env,500).catch(()=>null);
        await repairJobCityBatch(env,100).catch(()=>null);
        await unpublishNonJobsBatch(env,2000).catch(()=>null);
        await recoverRejectedJobsBatch(env,180).catch(()=>null);
        return;
      }
      // A schedule none of the branches above recognised: note the exact string so a mismatch shows up in D1.
      await env.DB?.prepare("INSERT INTO outreach_runs(id,kind,trigger,note) VALUES (?,'unmatched_cron',?,NULL)")
        .bind(crypto.randomUUID(),String(event.cron||'')).run().catch(()=>null);
      if(new Date(event.scheduledTime??Date.now()).getUTCMinutes()%5===2)await recordedSummaryRun(env,event.cron);
    })();
    ctx.waitUntil(work);
    await work.catch(()=>null);
  }
};
