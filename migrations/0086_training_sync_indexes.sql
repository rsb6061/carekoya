-- The weekly Maryland training program sync looks up agencies by ZIP and agency
-- organizations by name. Without these indexes both lookups scan the national
-- tables (about 300,000 agencies), and since late November D1 has stopped the
-- sync with "exceeded its CPU time limit" before it relinks programs to schools.
CREATE INDEX IF NOT EXISTS idx_agencies_zip_active ON agencies(zip, is_active);
CREATE INDEX IF NOT EXISTS idx_agency_organizations_lower_name ON agency_organizations(lower(trim(canonical_name)));
