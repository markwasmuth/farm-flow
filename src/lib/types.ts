// Rock Bottom Farm — TypeScript types from SUPABASE_SCHEMA.sql

export type AssetType = 'plant' | 'animal' | 'equipment' | 'facility' | 'infrastructure' | 'bed' | 'other';

export type TaskInstanceStatus =
  | 'planned'
  | 'due'
  | 'in_progress'
  | 'blocked'
  | 'waiting'
  | 'waiting_on_vendor'
  | 'completed'
  | 'skipped'
  | 'overdue'
  | 'follow_up_needed'
  | 'verify_result';

export type TriageStatus = 'urgent' | 'soon' | 'later' | 'ignore_for_now';

export type VendorJobStatus =
  | 'requested'
  | 'contacted'
  | 'scheduled'
  | 'waiting_on_vendor'
  | 'completed'
  | 'follow_up_needed'
  | 'cancelled';

export type ConditionStatus = 'good' | 'fair' | 'poor' | 'critical' | 'unknown';

export type ExternalDeadlineType = 'citation' | 'hoa' | 'seasonal' | 'weather' | 'vendor' | 'sale' | 'inspection' | 'other';

export type PhotoContext =
  | 'asset_profile'
  | 'completion_proof'
  | 'issue_photo'
  | 'before_after'
  | 'vendor_documentation'
  | 'plant_diagnostic'
  | 'service_documentation'
  | 'other';

export type ServiceRuleSource = 'manual' | 'manufacturer' | 'ai_suggested' | 'confirmed_from_web';

// --- Table types ---

export interface Property {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  timezone: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Zone {
  id: string;
  property_id: string;
  parent_zone_id: string | null;
  name: string;
  slug: string;
  zone_type: string | null;
  description: string | null;
  status: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Asset {
  id: string;
  property_id: string;
  zone_id: string | null;
  asset_type: AssetType;
  name: string;
  status: string;
  description: string | null;
  condition_status: ConditionStatus;
  is_problem_spot: boolean;
  is_hidden_infrastructure: boolean;
  external_ref: string | null;
  created_at: string;
  updated_at: string;
  // Joined
  zone?: Zone;
}

export interface Plant {
  id: string;
  asset_id: string;
  plant_type: string | null;
  common_name: string;
  scientific_name: string | null;
  variety: string | null;
  quantity: number | null;
  unit: string | null;
  planted_at: string | null;
  condition_status: string | null;
  irrigation_status: string | null;
  care_notes: string | null;
  created_at: string;
  updated_at: string;
  // Joined
  asset?: Asset;
}

export interface Equipment {
  id: string;
  asset_id: string;
  equipment_type: string;
  make: string | null;
  model: string | null;
  serial_number: string | null;
  purchase_date: string | null;
  current_hours: number;
  last_service_at_hours: number | null;
  next_service_at_hours: number | null;
  service_status: string | null;
  maintenance_notes: string | null;
  service_research_status: string | null;
  created_at: string;
  updated_at: string;
  // Joined
  asset?: Asset;
}

export interface Facility {
  id: string;
  asset_id: string;
  facility_type: string;
  building_class: string | null;
  utility_notes: string | null;
  maintenance_notes: string | null;
  installed_date: string | null;
  installed_by: string | null;
  promised_specs: string | null;
  actual_outcome: string | null;
  issues_emerged: string | null;
  created_at: string;
  updated_at: string;
  // Joined
  asset?: Asset;
}

export interface Task {
  id: string;
  property_id: string;
  zone_id: string | null;
  asset_id: string | null;
  title: string;
  description: string | null;
  category: string;
  task_type: string | null;
  priority: string | null;
  status: string;
  recurrence_rule: string | null;
  start_date: string | null;
  end_date: string | null;
  default_assignee_name: string | null;
  default_triage_status: TriageStatus | null;
  source_type: string | null;
  created_at: string;
  updated_at: string;
  // Joined
  zone?: Zone;
  asset?: Asset;
}

export interface TaskInstance {
  id: string;
  task_id: string;
  property_id: string;
  zone_id: string | null;
  asset_id: string | null;
  due_at: string | null;
  scheduled_for_date: string | null;
  status: TaskInstanceStatus;
  triage_status: TriageStatus | null;
  why_it_matters: string | null;
  external_deadline: string | null;
  external_deadline_type: ExternalDeadlineType | null;
  blocked_reason: string | null;
  assigned_to: string | null;
  completed_at: string | null;
  completed_by_name: string | null;
  completion_notes: string | null;
  anomaly_flag: boolean;
  follow_up_date: string | null;
  verify_result_date: string | null;
  source_calendar: string | null;
  google_sync_status: string | null;
  google_external_id: string | null;
  created_at: string;
  updated_at: string;
  // Joined
  task?: Task;
  zone?: Zone;
  asset?: Asset;
}

export interface Vendor {
  id: string;
  property_id: string;
  name: string;
  vendor_type: string;
  contact_name: string | null;
  phone: string | null;
  email: string | null;
  notes: string | null;
  preferred_schedule_notes: string | null;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface VendorJob {
  id: string;
  property_id: string;
  vendor_id: string;
  asset_id: string | null;
  zone_id: string | null;
  task_instance_id: string | null;
  job_type: string;
  title: string;
  description: string | null;
  status: VendorJobStatus;
  requested_at: string | null;
  contacted_at: string | null;
  scheduled_for: string | null;
  completed_at: string | null;
  promised_scope: string | null;
  actual_scope: string | null;
  failure_notes: string | null;
  follow_up_date: string | null;
  latest_update: string | null;
  created_at: string;
  updated_at: string;
  // Joined
  vendor?: Vendor;
  asset?: Asset;
  zone?: Zone;
}

export interface EquipmentHourLog {
  id: string;
  equipment_id: string;
  logged_at: string;
  entry_date: string;
  hours_added: number;
  resulting_total_hours: number;
  note: string | null;
  created_at: string;
}

export interface ServiceRule {
  id: string;
  equipment_id: string;
  service_type: string;
  interval_hours: number | null;
  interval_days: number | null;
  last_completed_at_hours: number | null;
  last_completed_at_date: string | null;
  next_due_at_hours: number | null;
  next_due_at_date: string | null;
  source: ServiceRuleSource;
  is_confirmed: boolean;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Photo {
  id: string;
  property_id: string;
  zone_id: string | null;
  asset_id: string | null;
  task_instance_id: string | null;
  vendor_job_id: string | null;
  file_path: string;
  file_type: string;
  caption: string | null;
  context_type: PhotoContext | null;
  uploaded_by_name: string | null;
  taken_at: string | null;
  created_at: string;
}

// --- Task categories ---

export const TASK_CATEGORIES = [
  'watering',
  'fertilizing',
  'trimming',
  'planting',
  'transplanting',
  'spraying',
  'harvesting',
  'mowing',
  'inspection',
  'vendor_work',
  'general',
  'other',
] as const;

export type TaskCategory = typeof TASK_CATEGORIES[number];
