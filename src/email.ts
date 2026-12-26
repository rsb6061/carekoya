import { waitText } from './applicants';
export type EmailSendResult = {
  messageId?: string;
};

export type EmailAttachment = {
  content: string | ArrayBuffer | ArrayBufferView;
  filename: string;
  type: string;
  disposition: 'attachment' | 'inline';
};

export type EmailBinding = {
  send(message: {
    from: string;
    to: string | string[];
    subject: string;
    html?: string;
    text?: string;
    replyTo?: string;
    bcc?: string | string[];
    attachments?: EmailAttachment[];
    headers?: Record<string,string>;
  }): Promise<EmailSendResult>;
};

const esc = (value: string) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#039;'
}[char] || char));

function shell(title:string, body:string) {
  return `<div style="background:#ffffff;padding:32px 18px;font-family:Figtree,Arial,Helvetica,sans-serif;color:#191e49">
    <div style="max-width:600px;margin:0 auto;background:#f7f6fb;border:1px solid #e8e6f0;border-radius:24px;padding:32px">
      <div style="font-size:20px;font-weight:700;margin-bottom:28px;color:#191e49">CareJoys</div>
      <h1 style="font-family:Figtree,Arial,Helvetica,sans-serif;font-weight:600;font-size:32px;line-height:1.1;letter-spacing:-.02em;margin:0 0 18px;color:#191e49">${esc(title)}</h1>
      ${body}
      <p style="font-size:14px;line-height:1.6;color:#8a8ca3;margin-top:28px">CareJoys · carejoys.com</p>
    </div>
  </div>`;
}

export function employerMagicLinkEmail(name:string, link:string) {
  const first=esc(name||'there');
  const url=esc(link);
  return {
    subject:'Your CareJoys sign-in link',
    html:shell('Sign in to CareJoys',`
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Hi ${first},</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Use this secure link to open your CareJoys recruiting workspace. It expires in 15 minutes and can only be used once.</p>
      <p style="margin:26px 0"><a href="${url}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">Open my workspace</a></p>
      <p style="font-size:14px;line-height:1.6;color:#5b5f7e">If you did not request this link, you can ignore this email.</p>`),
    text:`Hi ${name||'there'},\n\nUse this secure link to sign in to your CareJoys recruiting workspace. It expires in 15 minutes and can only be used once:\n\n${link}\n\nIf you did not request this link, ignore this email.\n\nCareJoys · carejoys.com`
  };
}

export function loginLinkEmail(link: string) {
  const url=esc(link);
  return {
    subject:'Your CareJoys sign-in link',
    html:shell('Sign in to CareJoys',`
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Hi there,</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Use this secure link to sign in to CareJoys. It expires in 60 minutes and can only be used once.</p>
      <p style="margin:26px 0"><a href="${url}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">Sign in to CareJoys</a></p>
      <p style="font-size:14px;line-height:1.6;color:#5b5f7e">If you did not request this link, you can ignore this email.</p>`),
    text:`Hi there,\n\nUse this secure link to sign in to CareJoys. It expires in 60 minutes and can only be used once:\n\n${link}\n\nIf you did not request this link, ignore this email.\n\nCareJoys · carejoys.com`
  };
}

export function caregiverActivationEmail(firstName: string, link: string) {
  const name=esc(firstName||'there');
  const url=esc(link);
  return {
    subject:'Your caregiver profile: confirm your availability',
    html:shell('Are you looking for caregiver work right now?',`
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Hi ${name},</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">You previously created a caregiver profile on CareKoya. The caregiver network is now CareJoys.</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Your profile may be discoverable to care employers, but your availability is shown as <strong>unconfirmed</strong> until you refresh it. Confirm here if you are currently looking:</p>
      <p style="margin:26px 0"><a href="${url}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">Confirm my availability</a></p>
      <p style="font-size:14px;line-height:1.6;color:#5b5f7e">You can also tell us you are not looking, which will remove your profile from employer search.</p>`),
    text:`Hi ${firstName||'there'},\n\nYou previously created a caregiver profile on CareKoya. The caregiver network is now CareJoys. Your profile may be discoverable to care employers, but your availability is shown as unconfirmed until you refresh it.\n\nConfirm or update your availability:\n${link}\n\nCareJoys · carejoys.com`
  };
}

/** Second and last reactivation email, for legacy caregivers who got the first one and haven't confirmed. */
export function caregiverActivationReminderEmail(firstName: string, link: string) {
  const name=esc(firstName||'there');
  const url=esc(link);
  return {
    subject:'Still looking for caregiver work? Confirm your CareJoys profile',
    html:shell('Your caregiver profile is waiting',`
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Hi ${name},</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">A quick reminder: your CareKoya caregiver profile is now on CareJoys, and it still shows your availability as <strong>unconfirmed</strong>.</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">CareJoys now lists more than 1,500 caregiver jobs from home care agencies, and once your profile is confirmed you can apply in one click. It takes about a minute.</p>
      <p style="margin:26px 0"><a href="${url}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">Confirm my availability</a></p>
      <p style="font-size:14px;line-height:1.6;color:#5b5f7e">Not looking right now? Use the same link to tell us, and we'll remove your profile from employer search. This link replaces the one we sent in September.</p>`),
    text:`Hi ${firstName||'there'},\n\nA quick reminder: your CareKoya caregiver profile is now on CareJoys, and it still shows your availability as unconfirmed. CareJoys now lists more than 1,500 caregiver jobs from home care agencies, and once your profile is confirmed you can apply in one click.\n\nConfirm or update your availability:\n${link}\n\nNot looking right now? Use the same link to tell us, and we'll remove your profile from employer search. This link replaces the one we sent in September.\n\nCareJoys · carejoys.com`
  };
}

export function caregiverJobInviteEmail(input:{
  firstName:string; company:string; title:string; role:string; location:string; pay:string; shift:string; link:string;
  /** The employer's own words about working there, from their workspace settings. */
  about?:string; benefits?:string;
}) {
  const aboutHtml=input.about||input.benefits?`<div style="margin:20px 0;color:#5b5f7e;line-height:1.7">${input.about?`<p style="margin:0 0 8px"><strong>About ${esc(input.company)}:</strong> ${esc(input.about)}</p>`:''}${input.benefits?`<p style="margin:0"><strong>Benefits:</strong> ${esc(input.benefits)}</p>`:''}</div>`:'';
  const aboutText=[input.about?`About ${input.company}: ${input.about}`:'',input.benefits?`Benefits: ${input.benefits}`:''].filter(Boolean).join('\n');
  const location=esc(input.location||'Location provided by employer');
  const pay=esc(input.pay||'Pay discussed with employer');
  const shift=esc(input.shift||'Shift details provided by employer');
  const url=esc(input.link);
  return {
    subject:`${input.company}: interested in this ${input.role||'caregiver'} role?`,
    html:shell('A local employer wants to know if you’re interested',`
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Hi ${esc(input.firstName||'there')},</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e"><strong>${esc(input.company)}</strong> is hiring for <strong>${esc(input.title)}</strong>.</p>
      <div style="background:#ffffff;border:1px solid #e8e6f0;border-radius:18px;padding:16px 18px;margin:20px 0;color:#5b5f7e;line-height:1.7">
        <div>${location}</div><div>${pay}</div><div>${shift}</div>
      </div>${aboutHtml}
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Tap below to see the details and tell CareJoys whether you’re interested. If you are, you can choose an available interview time if the employer has added one.</p>
      <p style="margin:26px 0"><a href="${url}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">View job and respond</a></p>`),
    text:`Hi ${input.firstName||'there'},\n\n${input.company} is hiring for ${input.title}.\n${input.location}\n${input.pay}\n${input.shift}${aboutText?'\n\n'+aboutText:''}\n\nView the job and respond here:\n${input.link}\n\nCareJoys · carejoys.com`
  };
}

export function employerCandidateInterestedEmail(input:{
  recipientName:string; caregiverName:string; caregiverEmail:string; title:string; location:string; appLink:string; hasInterviewSlots:boolean; locked?:boolean;
}) {
  if(input.locked)return {
    subject:`Interested candidate: ${input.caregiverName} — ${input.title}`,
    html:shell('A caregiver is interested',`
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Hi ${esc(input.recipientName||'there')},</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e"><strong>${esc(input.caregiverName)}</strong> said they are interested in <strong>${esc(input.title)}</strong>${input.location?' in '+esc(input.location):''}.</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">You've used your free introductions. Upgrade in your workspace to see how to reach them.</p>
      <p style="margin:26px 0"><a href="${esc(input.appLink)}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">Open recruiting workspace</a></p>`),
    text:`Hi ${input.recipientName||'there'},\n\n${input.caregiverName} is interested in ${input.title}${input.location?' in '+input.location:''}.\n\nYou've used your free introductions. Upgrade in your workspace to see how to reach them.\n\n${input.appLink}\n\nCareJoys · carejoys.com`
  };
  return {
    subject:`Interested candidate: ${input.caregiverName} — ${input.title}`,
    html:shell('A caregiver is interested',`
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Hi ${esc(input.recipientName||'there')},</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e"><strong>${esc(input.caregiverName)}</strong> said they are interested in <strong>${esc(input.title)}</strong>${input.location?' in '+esc(input.location):''}.</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">The caregiver confirmed interest in this job, so you can reach them at <a href="mailto:${esc(input.caregiverEmail)}">${esc(input.caregiverEmail)}</a>.</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">${input.hasInterviewSlots?'They can also choose one of your available interview times.':'You can follow up directly. Interview scheduling in CareJoys is optional.'}</p>
      <p style="margin:26px 0"><a href="${esc(input.appLink)}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">Open recruiting workspace</a></p>`),
    text:`Hi ${input.recipientName||'there'},\n\n${input.caregiverName} is interested in ${input.title}${input.location?' in '+input.location:''}.\n\nThe caregiver confirmed interest and can be reached at ${input.caregiverEmail}.\n\n${input.hasInterviewSlots?'They can also book one of your interview times.':'You can follow up directly; interview scheduling is optional.'}\n\n${input.appLink}\n\nCareJoys · carejoys.com`
  };
}

export function talentAlertEmail(input:{
  recipientName:string; label:string; count:number; people:{name:string;detail:string}[]; link:string; offLink:string;
}) {
  const more=input.count-input.people.length;
  const noun=input.count===1?'caregiver':'caregivers';
  return {
    subject:`${input.count} new ${noun} for your search: ${input.label}`,
    html:shell(`${input.count} new ${noun} near you`,`
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Hi ${esc(input.recipientName||'there')},</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">New caregivers joined CareJoys who match your saved search <strong>${esc(input.label)}</strong>.</p>
      <div style="background:#ffffff;border:1px solid #e8e6f0;border-radius:18px;padding:12px 18px;margin:20px 0;color:#5b5f7e;line-height:1.6">
        ${input.people.map(p=>`<div style="padding:6px 0"><strong>${esc(p.name)}</strong><br>${esc(p.detail)}</div>`).join('')}
        ${more>0?`<div style="padding:6px 0">and ${more} more</div>`:''}
      </div>
      <p style="margin:26px 0"><a href="${esc(input.link)}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">See them in CareJoys</a></p>
      <p style="font-size:14px;line-height:1.6;color:#8a8ca3">Don't need this alert anymore? <a href="${esc(input.offLink)}" style="color:#8a8ca3">Turn it off</a>.</p>`),
    text:`Hi ${input.recipientName||'there'},\n\nNew caregivers joined CareJoys who match your saved search "${input.label}":\n\n${input.people.map(p=>`${p.name} - ${p.detail}`).join('\n')}${more>0?`\nand ${more} more`:''}\n\nSee them: ${input.link}\n\nTurn off this alert: ${input.offLink}\n\nCareJoys · carejoys.com`
  };
}

export function interviewConfirmedEmail(input:{
  recipientName:string; company:string; caregiverName:string; title:string; startsLabel:string; where?:string;
}) {
  return {
    subject:`Interview confirmed: ${input.title}`,
    html:shell('Your CareJoys interview is booked',`
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Hi ${esc(input.recipientName||'there')},</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">The interview for <strong>${esc(input.title)}</strong> with <strong>${esc(input.company)}</strong> and <strong>${esc(input.caregiverName)}</strong> is confirmed.</p>
      <p style="font-size:18px;font-weight:700;margin:22px 0">${esc(input.startsLabel)}</p>
      ${input.where?`<p style="font-size:16px;line-height:1.6;color:#5b5f7e"><strong>Where:</strong> ${esc(input.where)}</p>`:''}
      <p style="font-size:14px;line-height:1.6;color:#5b5f7e">A calendar invite is attached.${input.where?'':' The employer should follow up directly with the interview format or meeting location.'}</p>`),
    text:`Hi ${input.recipientName||'there'},\n\nYour CareJoys interview for ${input.title} with ${input.company} and ${input.caregiverName} is confirmed for ${input.startsLabel}.${input.where?'\nWhere: '+input.where:''}\n\nA calendar invite is attached.\n\nCareJoys · carejoys.com`
  };
}

export function cloudflareEmailTest() {
  return {
    subject:'CareJoys Cloudflare email test',
    html:'<div style="font-family:Arial,Helvetica,sans-serif"><h2>CareJoys email is live.</h2><p>This message was sent directly from the CareJoys Cloudflare Worker using Cloudflare Email Service.</p></div>',
    text:'CareJoys email is live. This message was sent directly from the CareJoys Cloudflare Worker using Cloudflare Email Service.'
  };
}


export function agencyCandidateTeaserEmail(input:{
  contactName:string;
  agencyName:string;
  candidateCount:number;
  previews:Array<{role:string;area:string;experience:string;freshness:string}>;
  claimLink:string;
}) {
  const rows=input.previews.slice(0,3).map(p=>`
    <div style="background:#f6f3ff;border:1px solid #e8e6f0;border-radius:16px;padding:13px 15px;margin:9px 0">
      <div style="font-weight:700;color:#191e49">${esc(p.role||'Caregiver')}</div>
      <div style="font-size:14px;line-height:1.5;color:#5b5f7e">${[p.area,p.experience,p.freshness].filter(Boolean).map(esc).join(' · ')}</div>
    </div>`).join('');
  return {
    subject:`CareJoys found ${input.candidateCount} caregiver match${input.candidateCount===1?'':'es'} for ${input.agencyName}`,
    html:shell(`Caregiver matches near ${input.agencyName}`,`
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Hi ${esc(input.contactName||'there')},</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">CareJoys matched ${input.candidateCount} caregiver profile${input.candidateCount===1?'':'s'} to your agency based on location, caregiver role, and your provider profile.</p>
      ${rows}
      <p style="font-size:14px;line-height:1.6;color:#5b5f7e">These previews are intentionally de-identified. Claim your agency to review the matching profiles, confirm what you hire for, and contact interested caregivers through CareJoys.</p>
      <p style="margin:26px 0"><a href="${esc(input.claimLink)}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">Review caregiver matches</a></p>
      <p style="font-size:14px;line-height:1.6;color:#8a8ca3">Your first 5 interested caregiver candidates are free.</p>`),
    text:`Hi ${input.contactName||'there'},\n\nCareJoys matched ${input.candidateCount} caregiver profile${input.candidateCount===1?'':'s'} to ${input.agencyName} based on location, caregiver role, and your provider profile.\n\n${input.previews.slice(0,3).map(p=>[p.role,p.area,p.experience,p.freshness].filter(Boolean).join(' · ')).join('\n')}\n\nThe previews are de-identified. Claim your agency to review the matches and confirm your hiring profile:\n${input.claimLink}\n\nYour first 5 interested caregiver candidates are free.\n\nCareJoys · carejoys.com`
  };
}


export function schoolPlacementInviteEmail(input:{
  contactName:string;
  programName:string;
  claimLink:string;
}) {
  return {
    subject:`A free job page for ${input.programName} graduates`,
    html:shell('A free job page for your CNA/GNA graduates',`
      <p style="${P}">Hi ${esc(input.contactName||'there')},</p>
      <p style="${P}">CareJoys lists current caregiver, CNA and GNA jobs near your graduates in one place, with pay shown up front. Graduates can look at nearby jobs before they sign up, and they choose which employers see their profile.</p>
      <p style="${P}"><strong>It's free for your program and your graduates.</strong></p>
      <p style="${P}">${esc(input.programName)} already has its own CareJoys page. Share it with students, and set it up to see how many graduates find work:</p>
      <p style="margin:26px 0"><a href="${esc(input.claimLink)}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">See ${esc(input.programName)}'s page</a></p>
      <p style="${P}">One more ask: could you add the link to your website's career resources or "after graduation" page? Suggested line: <em>Find CNA and caregiver jobs near you: CareJoys (free)</em>, linking to ${esc(input.claimLink)}</p>`),
    text:`Hi ${input.contactName||'there'},\n\nCareJoys lists current caregiver, CNA and GNA jobs near your graduates in one place, with pay shown up front. Graduates can look at nearby jobs before they sign up, and they choose which employers see their profile. It's free for your program and your graduates.\n\n${input.programName} already has its own CareJoys page. Share it with students, and set it up to see how many graduates find work:\n${input.claimLink}\n\nOne more ask: could you add the link to your website's career resources or "after graduation" page? Suggested line: "Find CNA and caregiver jobs near you: CareJoys (free)", linking to ${input.claimLink}\n\nCareJoys · carejoys.com`
  };
}

export function schoolMagicLinkEmail(input:{contactName:string;programName:string;link:string}) {
  return {
    subject:'Your CareJoys school sign-in link',
    html:shell('Open your CareJoys placement dashboard',`
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Hi ${esc(input.contactName||'there')},</p>
      <p style="font-size:16px;line-height:1.6;color:#5b5f7e">Use this secure one-time link to open the CareJoys dashboard for <strong>${esc(input.programName)}</strong>. It expires in 15 minutes.</p>
      <p style="margin:26px 0"><a href="${esc(input.link)}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">Open placement dashboard</a></p>`),
    text:`Hi ${input.contactName||'there'},\n\nUse this secure one-time link to open the CareJoys placement dashboard for ${input.programName}. It expires in 15 minutes:\n\n${input.link}\n\nCareJoys · carejoys.com`
  };
}

type InterestPreview={label:string;detail:string};
const P='font-size:16px;line-height:1.6;color:#5b5f7e';
const BUTTON='display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700';
function interestRows(items:InterestPreview[]){
  return items.slice(0,5).map(p=>`
    <div style="background:#f6f3ff;border:1px solid #e8e6f0;border-radius:16px;padding:13px 15px;margin:9px 0">
      <div style="font-weight:700;color:#191e49">${esc(p.label)}</div>
      <div style="font-size:14px;line-height:1.5;color:#5b5f7e">${esc(p.detail)}</div>
    </div>`).join('');
}

// To an agency that hasn't claimed its CareJoys listing: real caregivers asked to be sent to it.
// The previews stay de-identified until the agency verifies its address.
export function agencyInterestActivationEmail(input:{contactName:string;agencyName:string;items:InterestPreview[];count:number;link:string}) {
  const many=input.count===1?'A caregiver wants':`${input.count} caregivers want`;
  return {
    subject:`${many} to work with ${input.agencyName}`,
    html:shell(`${many} to work with you`,`
      <p style="${P}">Hi ${esc(input.contactName||'there')},</p>
      <p style="${P}">${input.count===1?'A caregiver':'Caregivers'} on CareJoys asked us to send ${input.count===1?'their profile':'their profiles'} to <strong>${esc(input.agencyName)}</strong>.</p>
      ${interestRows(input.items)}
      <p style="${P}">Verify your agency email to see ${input.count===1?'their':'each'} full profile and contact details. It's free.</p>
      <p style="margin:26px 0"><a href="${esc(input.link)}" style="${BUTTON}">View ${input.count===1?'caregiver':'caregivers'}</a></p>`),
    text:`Hi ${input.contactName||'there'},\n\n${input.count===1?'A caregiver':'Caregivers'} on CareJoys asked us to send ${input.count===1?'their profile':'their profiles'} to ${input.agencyName}.\n\n${input.items.slice(0,5).map(p=>p.label+' · '+p.detail).join('\n')}\n\nVerify your agency email to see the full profile and contact details. It's free:\n${input.link}\n\nCareJoys · carejoys.com`
  };
}

// To an agency that already claimed its listing: new caregivers in its Inbox.
export function agencyInterestNotifyEmail(input:{recipientName:string;agencyName:string;items:InterestPreview[];count:number;link:string}) {
  const subject=input.count===1?`New caregiver for ${input.agencyName}: ${input.items[0]?.label||'Caregiver'}`:`${input.count} new caregivers for ${input.agencyName}`;
  return {
    subject,
    html:shell(input.count===1?'A caregiver wants to work with you':`${input.count} caregivers want to work with you`,`
      <p style="${P}">Hi ${esc(input.recipientName||'there')},</p>
      <p style="${P}">${input.count===1?'This caregiver':'These caregivers'} asked CareJoys to send ${input.count===1?'their profile':'their profiles'} to ${esc(input.agencyName)}. Contact details are in your Inbox.</p>
      ${interestRows(input.items)}
      <p style="margin:26px 0"><a href="${esc(input.link)}" style="${BUTTON}">Open your Inbox</a></p>`),
    text:`Hi ${input.recipientName||'there'},\n\n${input.count===1?'This caregiver':'These caregivers'} asked CareJoys to send ${input.count===1?'their profile':'their profiles'} to ${input.agencyName}:\n\n${input.items.slice(0,5).map(p=>p.label+' · '+p.detail).join('\n')}\n\nOpen your Inbox:\n${input.link}\n\nCareJoys · carejoys.com`
  };
}

// To an agency that asked for applications by email: one caregiver's application, resume attached.
export function agencyApplicationEmail(input:{agencyName:string;contactName:string;jobTitle:string;name:string;email:string;phone:string;location:string;
  credentials:string;license:string;experience:string;availability:string;start:string;desiredPay:string;hasResume:boolean;details?:[string,string][]}) {
  const rows:[string,string][]=([
    ['Name',input.name],['Phone',input.phone],['Email',input.email],['Location',input.location],['Credentials',input.credentials],
    ['License #',input.license],['Experience',input.experience],['Availability',input.availability],['Can start',input.start],['Desired pay',input.desiredPay],
    ...(input.details||[])
  ] as [string,string][]).filter(r=>r[1]);
  const job=input.jobTitle||'your caregiver job';
  const resumeLine=input.hasResume?'Their resume is attached.':'They haven’t uploaded a resume file yet.';
  return {
    subject:`New application: ${input.name||'Caregiver'} for ${job}`,
    html:shell('New caregiver application',`
      <p style="${P}">Hi ${esc(input.contactName||'there')},</p>
      <p style="${P}">${esc(input.name||'A caregiver')} applied to ${esc(job)} at ${esc(input.agencyName)} through CareJoys. ${esc(resumeLine)} Reply to this email to reach them directly.</p>
      <table style="width:100%;border-collapse:collapse;margin:18px 0">${rows.map(([k,v])=>`<tr><td style="padding:7px 10px 7px 0;color:#8a8ca3;font-size:14px;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:7px 0;color:#191e49;font-size:15px">${esc(v)}</td></tr>`).join('')}</table>`),
    text:`Hi ${input.contactName||'there'},\n\n${input.name||'A caregiver'} applied to ${job} at ${input.agencyName} through CareJoys. ${resumeLine} Reply to this email to reach them directly.\n\n${rows.map(([k,v])=>k+': '+v).join('\n')}\n\nCareJoys · carejoys.com`
  };
}

// To the caregiver: nothing is sent to an agency until they press Send on this link.
export function caregiverInterestConfirmEmail(input:{firstName:string;targets:InterestPreview[];link:string;viaAssistant:boolean}) {
  const one=input.targets.length===1;
  return {
    subject:one?`Send your CareJoys profile to ${input.targets[0].label}?`:`Send your CareJoys profile to ${input.targets.length} agencies?`,
    html:shell('Confirm where your profile goes',`
      <p style="${P}">Hi ${esc(input.firstName||'there')},</p>
      <p style="${P}">${input.viaAssistant?'Your AI assistant asked CareJoys':'You asked CareJoys'} to send your caregiver profile to:</p>
      ${interestRows(input.targets)}
      <p style="${P}">Nothing has been sent yet. Press the button to send it. The link works for 48 hours.</p>
      <p style="margin:26px 0"><a href="${esc(input.link)}" style="${BUTTON}">Review and send</a></p>
      <p style="font-size:14px;line-height:1.6;color:#5b5f7e">If this wasn't you, ignore this email and nothing will be sent.</p>`),
    text:`Hi ${input.firstName||'there'},\n\n${input.viaAssistant?'Your AI assistant asked CareJoys':'You asked CareJoys'} to send your caregiver profile to:\n\n${input.targets.map(p=>p.label+' · '+p.detail).join('\n')}\n\nNothing has been sent yet. Review and send (works for 48 hours):\n${input.link}\n\nIf this wasn't you, ignore this email and nothing will be sent.\n\nCareJoys · carejoys.com`
  };
}

/** Sent to a caregiver right after they apply with their CareJoys profile. */
export function caregiverApplicationEmail(input:{firstName:string;jobTitle:string;employerName:string;employerOnCareJoys:boolean;applicationUrl:string;dashboardLink:string;submittedOnEmployerSite?:boolean}) {
  const employer=input.employerName||'the employer';
  const next=input.submittedOnEmployerSite
    ?`CareJoys submitted your application on ${employer}'s own job site with your resume. They'll contact you directly.`
    :input.employerOnCareJoys
    ?`We sent your CareJoys profile to ${employer}. When they reply, you'll get an email and see it on your dashboard.`
    :`${employer} isn't on CareJoys yet, so they take applications on their own site. Finish there so they see you.`;
  const finishLink=!input.submittedOnEmployerSite&&!input.employerOnCareJoys&&input.applicationUrl;
  // Saved on CareJoys but not sent: the employer takes applications on its own site and hasn't seen anything yet.
  const savedOnly=!input.submittedOnEmployerSite&&!input.employerOnCareJoys;
  const lead=savedOnly
    ?`You saved ${input.jobTitle} at ${employer}. You haven't applied yet.`
    :`You applied to ${input.jobTitle} at ${employer}${input.submittedOnEmployerSite?'':' with your CareJoys profile'}.`;
  return {
    subject:savedOnly?`Finish applying: ${input.jobTitle} at ${employer}`:`You applied: ${input.jobTitle} at ${employer}`,
    html:shell(savedOnly?'Not sent yet':'Application sent',`
      <p style="${P}">Hi ${esc(input.firstName||'there')},</p>
      <p style="${P}">${savedOnly
        ?`You saved <strong>${esc(input.jobTitle)}</strong> at <strong>${esc(employer)}</strong>. You haven't applied yet.`
        :`You applied to <strong>${esc(input.jobTitle)}</strong> at <strong>${esc(employer)}</strong>${input.submittedOnEmployerSite?'':' with your CareJoys profile'}.`}</p>
      <p style="${P}">${esc(next)}</p>
      ${finishLink?`<p style="margin:26px 0"><a href="${esc(input.applicationUrl)}" style="${BUTTON}">Finish on ${esc(employer)}'s site</a></p>`:''}
      <p style="${P}"><a href="${esc(input.dashboardLink)}" style="color:#b8368f">See your applications</a></p>`),
    text:`Hi ${input.firstName||'there'},\n\n${lead}\n\n${next}\n\n${finishLink?'Finish on their site: '+input.applicationUrl+'\n\n':''}See your applications: ${input.dashboardLink}\n\nCareJoys · carejoys.com`
  };
}

/**
 * Outreach to an agency whose openings CareJoys already lists. It leads with what works on day one (its jobs are live,
 * applications land in one inbox, the widget is free); matching is promised only as caregivers near them join.
 */
export function agencyHiringNeedsEmail(input:{contactName:string;agencyName:string;jobCount:number;city:string;link:string}) {
  const P='font-size:16px;line-height:1.6;color:#5b5f7e';
  const near=input.city?`near ${input.city}`:'near you';
  const lines=[
    `Most caregiver applicants take the first agency that calls them back. We help ${input.agencyName} be that agency.`,
    `Forward your Indeed and CareerPlug applications to one address and CareJoys answers each one within 30 minutes, screens them, and books interviews straight into your calendar. Every Monday you get the numbers: how many applied, how fast they were reached, how many showed.`,
    // Only agencies whose openings CareJoys already lists are told so.
    ...(input.jobCount>0?[`We already list ${input.jobCount===1?'one of your openings':input.jobCount+' of your openings'} on CareJoys, so caregivers ${near} can apply there too.`]:[]),
    `Your first month is free. Setup takes about five minutes and nothing changes on Indeed.`
  ];
  return {
    subject:`${input.agencyName}: answer every caregiver applicant in 30 minutes`,
    html:shell('Hire caregivers faster',`
      <p style="${P}">Hi ${esc(input.contactName||'there')},</p>
      ${lines.map(l=>`<p style="${P}">${esc(l)}</p>`).join('\n      ')}
      <p style="margin:26px 0"><a href="${esc(input.link)}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">Set up my hiring</a></p>
      <p style="${P}">Rebecca<br>CareJoys</p>`),
    text:`Hi ${input.contactName||'there'},\n\n${lines.join('\n\n').replace(/’/g,"'")}\n\nSet up my hiring: ${input.link}\n\nRebecca\nCareJoys`
  };
}

/** The facility outreach pilot email (Rebecca approved 2026-10-10), to small assisted living homes. */
export function facilityPilotEmail(input:{contactName:string;facilityName:string;jobCount:number;city:string;link:string}) {
  const P='font-size:16px;line-height:1.6;color:#5b5f7e';
  const near=input.city?`near ${input.city}`:'near you';
  // Only facilities whose openings CareJoys already lists are told so.
  const listed=input.jobCount>0?`We already show ${input.facilityName}’s openings to caregivers searching ${near}. `:'';
  return {
    subject:`Caregivers and CNAs ${near} for ${input.facilityName}`,
    html:shell('Caregivers and CNAs near you',`
      <p style="${P}">Hi ${esc(input.contactName||'there')},</p>
      <p style="${P}">CareJoys is a free job site for caregivers and CNAs, built to help small assisted living homes fill shifts without staffing agency fees.</p>
      <p style="${P}">${esc(listed)}Claim your free listing and tell us the roles, shifts and pay you’re hiring for. When a caregiver who fits says they’re interested, we introduce you directly. There are no placement fees.</p>
      <p style="margin:26px 0"><a href="${esc(input.link)}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">Claim ${esc(input.facilityName)}’s free listing</a></p>
      <p style="${P}">You’ll also get a free widget that shows your openings on your own website and sends every application to one inbox.</p>
      <p style="${P}">Rebecca<br>CareJoys</p>`),
    text:`Hi ${input.contactName||'there'},\n\nCareJoys is a free job site for caregivers and CNAs, built to help small assisted living homes fill shifts without staffing agency fees.\n\n${listed.replace('’',"'")}Claim your free listing and tell us the roles, shifts and pay you're hiring for. When a caregiver who fits says they're interested, we introduce you directly. There are no placement fees.\n\nClaim ${input.facilityName}'s free listing: ${input.link}\n\nYou'll also get a free widget that shows your openings on your own website and sends every application to one inbox.\n\nRebecca\nCareJoys`
  };
}

/** Once, two days after an agency claims its profile without posting a job (Rebecca approves the copy before it sends). */
export function firstJobNudgeEmail(input:{contactName:string;agencyName:string;city:string;listedJobs:number;link:string}) {
  const P='font-size:16px;line-height:1.6;color:#5b5f7e';
  const near=input.city?`near ${input.city}`:'near you';
  const lines=[
    `Thanks for claiming ${input.agencyName} on CareJoys.`,
    `Post an opening and it becomes a job page that caregivers ${near} can find and apply to. Applications come straight to your inbox, and we suggest caregivers who fit the role, shifts and pay.`,
    // Only agencies whose careers-page jobs CareJoys already lists are told so.
    ...(input.listedJobs>0?[`We already show ${input.listedJobs===1?'one opening':input.listedJobs+' openings'} from your careers page. Jobs you post only on Indeed don’t reach us, so add those here.`]:[]),
    `It takes about two minutes: role, ZIP, pay and shifts.`
  ];
  return {
    subject:`Post your first caregiver job on CareJoys`,
    html:shell('Post your first job',`
      <p style="${P}">Hi ${esc(input.contactName||'there')},</p>
      ${lines.map(l=>`<p style="${P}">${esc(l)}</p>`).join('\n      ')}
      <p style="margin:26px 0"><a href="${esc(input.link)}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">Post a job</a></p>
      <p style="${P}">Rebecca<br>CareJoys</p>`),
    text:`Hi ${input.contactName||'there'},\n\n${lines.join('\n\n').replace(/’/g,"'")}\n\nPost a job: ${input.link}\n\nRebecca\nCareJoys`
  };
}

/** One question a week after an application was emailed to an agency: what happened? One link per answer. */
export function applicationFollowupEmail(input:{audience:'agency'|'caregiver';greeting:string;agencyName:string;caregiverName:string;jobTitle:string;answers:{label:string;link:string}[]}) {
  const P='font-size:16px;line-height:1.6;color:#5b5f7e';
  const forJob=input.jobTitle?` for ${input.jobTitle}`:'';
  const agency=input.audience==='agency';
  const subject=agency?`How did it go with ${input.caregiverName||'your applicant'}?`:`Did ${input.agencyName||'the employer'} get back to you?`;
  const intro=agency
    ?`About a week ago CareJoys sent you an application from ${input.caregiverName||'a caregiver'}${forJob}. How did it go? One tap answers:`
    :`About a week ago you applied to ${input.agencyName||'an employer'}${forJob} through CareJoys. What happened? One tap answers:`;
  const close=agency?'Your answer stays with CareJoys. It is not shown to the caregiver.':'Your answer stays with CareJoys. It is not shown to the employer.';
  return {
    subject,
    html:shell(agency?'How did it go?':'Did they get back to you?',`
      <p style="${P}">Hi ${esc(input.greeting||'there')},</p>
      <p style="${P}">${esc(intro)}</p>
      ${input.answers.map(a=>`<p style="margin:10px 0"><a href="${esc(a.link)}" style="display:inline-block;background:#ffffff;color:#b8368f;border:1px solid #b8368f;text-decoration:none;border-radius:999px;padding:11px 20px;font-weight:700">${esc(a.label)}</a></p>`).join('\n      ')}
      <p style="${P}">${esc(close)}</p>
      <p style="${P}">Rebecca<br>CareJoys</p>`),
    text:`Hi ${input.greeting||'there'},\n\n${intro}\n\n${input.answers.map(a=>`${a.label}: ${a.link}`).join('\n\n')}\n\n${close}\n\nRebecca\nCareJoys`.replace(/’/g,"'")
  };
}

/** "Still looking?" to a caregiver on the public directory, two weeks after they last confirmed. Two one-tap links. */
export function stillLookingEmail(firstName:string,yesLink:string,noLink:string){
  const P='font-size:16px;line-height:1.6;color:#5b5f7e';
  return {
    subject:'Still looking for caregiver work?',
    html:shell('Still looking for work?',`
      <p style="${P}">Hi ${esc(firstName||'there')},</p>
      <p style="${P}">Your CareJoys profile is listed for employers near you. So they only see people who are actually available, we check in every couple of weeks. One tap keeps you listed:</p>
      <p style="margin:26px 0"><a href="${esc(yesLink)}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">Yes, I’m still looking</a></p>
      <p style="${P}">Found something? <a href="${esc(noLink)}" style="color:#b8368f">Take me off the list</a>. You can come back any time from your dashboard.</p>
      <p style="${P}">If we don’t hear from you, your listing pauses on its own in about two weeks. Nothing is deleted.</p>`),
    text:`Hi ${firstName||'there'},

Your CareJoys profile is listed for employers near you. So they only see people who are actually available, we check in every couple of weeks.

Yes, I'm still looking: ${yesLink}

Take me off the list: ${noLink}

If we don't hear from you, your listing pauses on its own in about two weeks. Nothing is deleted.

CareJoys · carejoys.com`
  };
}

/** Adds a visible unsubscribe footer to a bulk/outreach email. Pair with `unsubscribeHeaders` from emailPreferences. */
// The postal address US anti-spam law asks for in outreach mail: the MAILING_ADDRESS secret, set per run by the Worker.
let mailingAddress='';
export function setMailingAddress(value:unknown){mailingAddress=typeof value==='string'?value.replace(/\s+/g,' ').trim().slice(0,200):''}
export function mailingAddressLine(){return mailingAddress}

export function withUnsubscribe<T extends {subject:string;html:string;text:string}>(message:T, unsubscribeLink:string):T {
  const url=esc(unsubscribeLink);
  const address=mailingAddress?`<br>CareJoys · ${esc(mailingAddress)}`:'';
  const footer=`<p style="font-size:12px;line-height:1.6;color:#8a8ca3;text-align:center;margin:14px 0 0">Don't want these emails? <a href="${url}" style="color:#8a8ca3">Unsubscribe</a>.${address}</p>`;
  const html=message.html.replace(/<\/div>\s*<\/div>\s*$/,`</div>${footer}</div>`);
  return {...message,html:html===message.html?message.html+footer:html,text:`${message.text}\n\nUnsubscribe: ${unsubscribeLink}${mailingAddress?'\nCareJoys · '+mailingAddress:''}`};
}

const p=(text:string)=>`<p style="font-size:16px;line-height:1.6;color:#5b5f7e">${text}</p>`;
const cta=(href:string,label:string)=>`<p style="margin:26px 0"><a href="${esc(href)}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">${esc(label)}</a></p>`;

/** One reminder, two days after an invitation the caregiver hasn't answered. */
export function caregiverInviteReminderEmail(input:{firstName:string;company:string;title:string;link:string}) {
  return {
    subject:`Still interested? ${input.company} is waiting to hear from you`,
    html:shell('Still thinking it over?',
      p(`Hi ${esc(input.firstName||'there')},`)+
      p(`<strong>${esc(input.company)}</strong> invited you to <strong>${esc(input.title)}</strong> a couple of days ago. One tap tells them yes or no, and either answer is fine.`)+
      cta(input.link,'See the job and answer')),
    text:`Hi ${input.firstName||'there'},\n\n${input.company} invited you to ${input.title} a couple of days ago. One tap tells them yes or no, and either answer is fine.\n\n${input.link}\n\nCareJoys · carejoys.com`
  };
}

/** One nudge, two days after a caregiver said yes and the employer hasn't done anything yet. */
export function employerInterestNudgeEmail(input:{recipientName:string;caregiverName:string;title:string;appLink:string}) {
  return {
    subject:`${input.caregiverName} is still waiting to hear from you`,
    html:shell(`${input.caregiverName} is waiting`,
      p(`Hi ${esc(input.recipientName||'there')},`)+
      p(`<strong>${esc(input.caregiverName)}</strong> said yes to <strong>${esc(input.title)}</strong> two days ago and hasn’t heard back yet.`)+
      p('Reach out, book an interview, or mark them not a fit so they can keep looking.')+
      cta(input.appLink,'Open their profile')),
    text:`Hi ${input.recipientName||'there'},\n\n${input.caregiverName} said yes to ${input.title} two days ago and hasn't heard back yet.\n\nReach out, book an interview, or mark them not a fit so they can keep looking.\n\n${input.appLink}\n\nCareJoys · carejoys.com`
  };
}

/** A kind close-out when the role is filled or the employer chose someone else. */
export function caregiverRoleClosedEmail(input:{firstName:string;company:string;title:string;filled:boolean;jobsLink:string}) {
  const line=input.filled
    ?`<strong>${esc(input.company)}</strong> has filled <strong>${esc(input.title)}</strong>. Thank you for saying you were interested.`
    :`<strong>${esc(input.company)}</strong> decided to go another way for <strong>${esc(input.title)}</strong>. Thank you for saying you were interested.`;
  return {
    subject:`Update on ${input.title}`,
    html:shell('An update on this job',
      p(`Hi ${esc(input.firstName||'there')},`)+p(line)+
      p('Your profile stays active, and CareJoys will keep matching you with jobs near you.')+
      cta(input.jobsLink,'See jobs near you')),
    text:`Hi ${input.firstName||'there'},\n\n${input.filled?`${input.company} has filled ${input.title}.`:`${input.company} decided to go another way for ${input.title}.`} Thank you for saying you were interested.\n\nYour profile stays active, and CareJoys will keep matching you with jobs near you.\n\n${input.jobsLink}\n\nCareJoys · carejoys.com`
  };
}

const button=(href:string,label:string)=>`<p style="margin:26px 0"><a href="${esc(href)}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700">${esc(label)}</a></p>`;

export type DigestPerson={name:string;title:string;detail:string};
/** The morning email: who applied since yesterday, who is still waiting on a reply, and today's interviews. */
export function dailyDigestEmail(input:{company:string;fresh:DigestPerson[];waiting:DigestPerson[];interviews:DigestPerson[];link:string;settingsLink:string}){
  const total=input.fresh.length+input.waiting.length+input.interviews.length;
  const list=(heading:string,people:DigestPerson[])=>people.length?`<h2 style="font-size:17px;margin:22px 0 8px">${esc(heading)}</h2><ul style="${P};padding-left:20px;margin:0">${people.slice(0,10).map(p=>`<li><strong>${esc(p.name)}</strong>${p.title?' · '+esc(p.title):''}${p.detail?' · '+esc(p.detail):''}</li>`).join('')}</ul>${people.length>10?`<p style="${P}">and ${people.length-10} more</p>`:''}`:'';
  const textList=(heading:string,people:DigestPerson[])=>people.length?`${heading}\n${people.slice(0,10).map(p=>'- '+[p.name,p.title,p.detail].filter(Boolean).join(' · ')).join('\n')}\n\n`:'';
  const subject=[input.fresh.length?`${input.fresh.length} new`:'',input.waiting.length?`${input.waiting.length} waiting on you`:'',input.interviews.length?`${input.interviews.length} interview${input.interviews.length===1?'':'s'} today`:''].filter(Boolean).join(', ');
  return {
    subject:`${input.company}: ${subject||total+' caregivers'}`,
    html:shell('Your caregivers this morning',`
      ${list('New since yesterday',input.fresh)}
      ${list('Waiting on your reply',input.waiting)}
      ${list('Interviews today',input.interviews)}
      ${button(input.link,'Open your candidates')}
      <p style="font-size:14px;line-height:1.6;color:#8a8ca3">You get this email on mornings when something needs you. <a href="${esc(input.settingsLink)}" style="color:#8a8ca3">Turn it off in Settings</a>.</p>`),
    text:`Your caregivers this morning\n\n${textList('New since yesterday',input.fresh)}${textList('Waiting on your reply',input.waiting)}${textList('Interviews today',input.interviews)}${input.link}\n\nTurn this email off in Settings: ${input.settingsLink}\n\nCareJoys · carejoys.com`
  };
}

/** The first-of-the-month results: what CareJoys did for the employer last month. */
export function monthlyResultsEmail(input:{company:string;month:string;views:number;applied:number;invited:number;yes:number;hired:number;link:string}){
  const rows:[string,number][]=[['Caregivers who viewed your jobs',input.views],['Applied to you through CareJoys',input.applied],['Invited',input.invited],['Said yes',input.yes],['Hired',input.hired]];
  return {
    subject:`${input.company} on CareJoys in ${input.month}: ${input.applied+input.yes} caregiver${input.applied+input.yes===1?'':'s'} interested, ${input.hired} hired`,
    html:shell(`Your ${input.month} on CareJoys`,`
      <table style="width:100%;border-collapse:collapse;${P}">${rows.map(([label,n])=>`<tr><td style="padding:6px 0;border-bottom:1px solid #eee">${esc(label)}</td><td style="padding:6px 0;border-bottom:1px solid #eee;text-align:right"><strong>${n}</strong></td></tr>`).join('')}</table>
      ${button(input.link,'Open your workspace')}`),
    text:`Your ${input.month} on CareJoys\n\n${rows.map(([label,n])=>label+': '+n).join('\n')}\n\n${input.link}\n\nCareJoys · carejoys.com`
  };
}

/** Sent by CareJoys for an agency to one of its own applicants: pick an interview time. */
export function applicantBookingInviteEmail(input:{firstName:string;company:string;position:string;link:string}){
  const job=input.position?`the ${input.position} job`:'your application';
  return {
    subject:`${input.company}: choose your interview time`,
    html:shell(`Choose your interview time`,`
      <p style="${P}">Hi ${esc(input.firstName||'there')},</p>
      <p style="${P}">Thanks for applying to ${esc(job)} at <strong>${esc(input.company)}</strong>. Pick the interview time that works for you, and you'll both get a calendar invite.</p>
      ${button(input.link,'Choose a time')}
      <p style="font-size:14px;line-height:1.6;color:#8a8ca3">CareJoys sends this for ${esc(input.company)}. If none of the times work, contact the agency directly.</p>`),
    text:`Hi ${input.firstName||'there'},\n\nThanks for applying to ${job} at ${input.company}. Pick the interview time that works for you, and you'll both get a calendar invite:\n\n${input.link}\n\nCareJoys sends this for ${input.company}.`
  };
}

export type WeeklyApplicantNumbers={received:number;live:number;contacted:number;medianMinutes:number|null;withinTarget:number;waiting:number;
  screened:number;booked:number;interviewsHeld:number;showed:number;noShow:number;started:number};

/** The Monday applicant report: last week's applicants, from first contact to first day. */
export function weeklyApplicantReportEmail(input:{company:string;week:WeeklyApplicantNumbers;link:string;settingsLink:string}){
  const w=input.week;
  const rows:[string,string][]=[
    ['New applicants',String(w.received)],
    ...(w.live?[
      ['Reached',`${w.contacted} of ${w.live}`] as [string,string],
      ['Typical time to first contact',waitText(w.medianMinutes)||'—'] as [string,string],
      ['Reached within 30 minutes',`${w.withinTarget} of ${w.live}`] as [string,string]
    ]:[]),
    ['Screened',String(w.screened)],
    ['Interviews booked',String(w.booked)],
    ['Came to their interview',w.interviewsHeld?`${w.showed} of ${w.interviewsHeld}`:'0'],
    ['Started work',String(w.started)]
  ];
  const lead=w.waiting?`${w.waiting} new applicant${w.waiting===1?' is':'s are'} still waiting for a first call.`:'';
  return {
    subject:`${input.company} last week: ${w.received} new applicant${w.received===1?'':'s'}, ${w.booked} interview${w.booked===1?'':'s'} booked, ${w.started} started`,
    html:shell('Your applicants last week',`
      ${lead?`<p style="${P}"><strong>${esc(lead)}</strong></p>`:''}
      <table style="width:100%;border-collapse:collapse;${P}">${rows.map(([label,v])=>`<tr><td style="padding:6px 0;border-bottom:1px solid #eee">${esc(label)}</td><td style="padding:6px 0;border-bottom:1px solid #eee;text-align:right"><strong>${esc(v)}</strong></td></tr>`).join('')}</table>
      <p style="font-size:14px;line-height:1.6;color:#8a8ca3">Time to first contact counts applicants who arrived by email, referral link or ad, from the moment they reached CareJoys. Uploaded lists aren't counted.</p>
      ${button(input.link,'Open your applicants')}
      <p style="font-size:14px;line-height:1.6;color:#8a8ca3">You get this email on Mondays after a week with applicants. <a href="${esc(input.settingsLink)}" style="color:#8a8ca3">Turn it off in Settings</a>.</p>`),
    text:`Your applicants last week\n\n${lead?lead+'\n\n':''}${rows.map(([label,v])=>label+': '+v).join('\n')}\n\n${input.link}\n\nTurn this email off in Settings: ${input.settingsLink}\n\nCareJoys · carejoys.com`
  };
}

/** One candidate sent to the agency's ATS or recruiting inbox, in a shape an ATS email parser can read. */
export function atsForwardEmail(input:{company:string;title:string;source:string;note:string;caregiver:{name:string;email:string;phone:string;city:string;state:string;zip:string;role:string;certifications:string};link:string}){
  const c=input.caregiver;
  const fields:[string,string][]=[['Name',c.name],['Email',c.email],['Phone',c.phone],['Location',[c.city,c.state,c.zip].filter(Boolean).join(', ')],['Role',c.role],['Certifications',c.certifications],['Position',input.title],['Source',input.source],['Note',input.note]];
  const shown=fields.filter(([,v])=>v);
  return {
    subject:`Candidate: ${c.name}${input.title?' — '+input.title:''} (CareJoys)`,
    html:shell(c.name,`
      <table style="width:100%;border-collapse:collapse;${P}">${shown.map(([k,v])=>`<tr><td style="padding:4px 12px 4px 0;vertical-align:top"><strong>${esc(k)}</strong></td><td style="padding:4px 0">${esc(v)}</td></tr>`).join('')}</table>
      ${button(input.link,'See them on CareJoys')}`),
    text:`${shown.map(([k,v])=>k+': '+v).join('\n')}\n\nOn CareJoys: ${input.link}\n\nForwarded by CareJoys for ${input.company}.`
  };
}

/**
 * Dead-pile reactivation, sent by CareJoys for an agency to someone who applied there before: "still looking?"
 * It speaks as the agency's named person, says CareJoys sends it for them, and offers a one-tap yes or no.
 */
export function agencyReactivationEmail(input:{firstName:string;senderName:string;agencyName:string;position:string;payText:string;yesLink:string;noLink:string}) {
  const role=input.position||'caregiver';
  const pay=input.payText?` paying ${input.payText}`:'';
  const twoButtons=`<p style="margin:26px 0"><a href="${esc(input.yesLink)}" style="display:inline-block;background:#b8368f;color:#fff;text-decoration:none;border-radius:999px;padding:14px 22px;font-weight:700;margin:0 8px 8px 0">Yes, I'm still looking</a><a href="${esc(input.noLink)}" style="display:inline-block;background:#fff;color:#b8368f;border:1px solid #b8368f;text-decoration:none;border-radius:999px;padding:13px 21px;font-weight:700">No, not right now</a></p>`;
  return {
    subject:`Still looking for caregiver work? ${input.agencyName} has open shifts`,
    html:shell('Still looking for caregiver work?',
      p(`Hi ${esc(input.firstName||'there')},`)+
      p(`This is ${esc(input.senderName)} with <strong>${esc(input.agencyName)}</strong>. You applied with us for a ${esc(role)} position a while back, and we have open shifts now${esc(pay)}.`)+
      p('Are you still looking for caregiver work? One tap tells us, and either answer is fine.')+
      twoButtons+
      `<p style="font-size:14px;line-height:1.6;color:#8a8ca3">${esc(input.agencyName)} works with CareJoys to get back to applicants. You're getting this because you applied to ${esc(input.agencyName)}.</p>`),
    text:`Hi ${input.firstName||'there'},\n\nThis is ${input.senderName} with ${input.agencyName}. You applied with us for a ${role} position a while back, and we have open shifts now${pay}.\n\nAre you still looking for caregiver work?\n\nYes, I'm still looking: ${input.yesLink}\nNo, not right now: ${input.noLink}\n\n${input.agencyName} works with CareJoys to get back to applicants. You're getting this because you applied to ${input.agencyName}.`
  };
}

type AlertJob={title:string;employerName:string;place:string;pay:string;url:string};
const alertJobList=(jobs:AlertJob[])=>`<ul style="padding-left:20px;margin:0 0 8px">${jobs.map(j=>`<li style="margin:0 0 16px;font-size:16px;line-height:1.5"><a href="${esc(j.url)}" style="color:#b8368f;font-weight:700">${esc(j.title)}</a><div style="color:#5b5f7e">${esc([j.employerName,j.place,j.pay].filter(Boolean).join(' · '))}</div></li>`).join('')}</ul>`;
const alertJobText=(jobs:AlertJob[])=>jobs.map(j=>`${j.title} · ${[j.employerName,j.place,j.pay].filter(Boolean).join(' · ')}\n${j.url}`).join('\n\n');

/** Sent once when someone leaves an email and ZIP on a job page: today's jobs, and a button to keep them coming. */
export function jobAlertConfirmEmail(input:{noun:string;zip:string;jobs:AlertJob[];confirmLink:string;moreLink:string}) {
  const intro=input.jobs.length
    ?`Here are ${input.noun} near ${input.zip} right now. Confirm below and we'll email you when new ones are posted, at most once a week.`
    :`There are no ${input.noun} near ${input.zip} right now. Confirm below and we'll email you when new ones are posted, at most once a week.`;
  return {
    subject:`Confirm your ${input.noun} near ${input.zip}`,
    html:shell(`${input.noun[0].toUpperCase()+input.noun.slice(1)} near ${input.zip}`,
      p(esc(intro))+(input.jobs.length?alertJobList(input.jobs):'')+
      cta(input.confirmLink,'Yes, email me new jobs')+
      p(`<a href="${esc(input.moreLink)}" style="color:#b8368f">See every job near ${esc(input.zip)}</a>`)+
      p('Didn’t ask for this? Ignore this email and we won’t send another.')),
    text:`${intro}\n\n${input.jobs.length?alertJobText(input.jobs)+'\n\n':''}Yes, email me new jobs: ${input.confirmLink}\n\nSee every job near ${input.zip}: ${input.moreLink}\n\nDidn’t ask for this? Ignore this email and we won’t send another.`
  };
}

/** The weekly alert: only jobs first seen since the last one. */
export function jobAlertEmail(input:{noun:string;zip:string;jobs:AlertJob[];total:number;moreLink:string;profileLink:string}) {
  const count=input.total===1?`1 new ${input.noun.replace(/s$/,'')}`:`${input.total} new ${input.noun}`;
  return {
    subject:`${count} near ${input.zip}`,
    html:shell(`${count[0].toUpperCase()+count.slice(1)} near ${input.zip}`,
      alertJobList(input.jobs)+
      (input.total>input.jobs.length?p(`<a href="${esc(input.moreLink)}" style="color:#b8368f">See all ${input.total} new jobs near ${esc(input.zip)}</a>`):'')+
      p('Apply faster next time: one free CareJoys profile sends your details to employers for you.')+
      cta(input.profileLink,'Create my free profile')),
    text:`${count} near ${input.zip}:\n\n${alertJobText(input.jobs)}\n\nSee every job near ${input.zip}: ${input.moreLink}\n\nCreate your free CareJoys profile: ${input.profileLink}`
  };
}
