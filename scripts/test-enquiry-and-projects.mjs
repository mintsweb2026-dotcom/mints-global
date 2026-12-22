import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { resolveEnquiryType, ENQUIRY_CONFIGS } from '../src/lib/enquiry.ts';
import { projects, getProjectSlug } from '../src/data/projects.ts';

console.log('Running Phase 2 regression tests...');

// 1. Enquiry type resolution & fallback
assert.equal(resolveEnquiryType('Mints ERP Demo'), 'Mints ERP Demo');
assert.equal(resolveEnquiryType('Mints+ERP+Demo'), 'Mints ERP Demo');
assert.equal(resolveEnquiryType('ShieldDesk Early Access'), 'ShieldDesk Early Access');
assert.equal(resolveEnquiryType('ShieldDesk+Early+Access'), 'ShieldDesk Early Access');
assert.equal(resolveEnquiryType('unknown-malicious-param'), 'General Enquiry');
assert.equal(resolveEnquiryType(null), 'General Enquiry');
assert.equal(resolveEnquiryType('unknown', 'Mints ERP Demo'), 'Mints ERP Demo');

// 2. Product enquiry metadata & routing safety
const erpConfig = ENQUIRY_CONFIGS['Mints ERP Demo'];
assert.equal(erpConfig.isProductEnquiry, true);
assert.equal(erpConfig.productId, 'mints-erp');
assert.equal(erpConfig.heading, 'Request a Mints ERP demo');

const sdConfig = ENQUIRY_CONFIGS['ShieldDesk Early Access'];
assert.equal(sdConfig.isProductEnquiry, true);
assert.equal(sdConfig.productId, 'shielddesk');
assert.equal(sdConfig.heading, 'Request ShieldDesk early access');

// 3. Project slugs uniqueness & non-empty categories
const slugs = projects.map((p) => getProjectSlug(p));
assert.equal(new Set(slugs).size, slugs.length, 'All project slugs must be unique');
assert.ok(slugs.includes('indie-summer-lookbook'));
assert.ok(slugs.includes('garden-ville-real-estate'));

const categories = Array.from(new Set(projects.map((p) => p.category.name)));
assert.ok(!categories.includes('Cyber Security'), 'Empty category Cyber Security should not exist');
assert.ok(!categories.includes('IT Infrastructure'), 'Empty category IT Infrastructure should not exist');

// 4. RFC 9116 security.txt check
const secTxt = fs.readFileSync(path.resolve('public/.well-known/security.txt'), 'utf8');
assert.ok(secTxt.includes('Contact: mailto:info@mintsglobal.ae'));
assert.ok(secTxt.includes('Expires:'));

console.log('All Phase 2 regression tests passed!');
