// Supabase data loaders — used by server components.
// Replaces the static mock-data.ts for pages that have been wired.

import { supabase, PROPERTY_SLUG } from './supabase';
import type {
  Property, Zone, Asset, Plant, Equipment, Facility,
  Task, TaskInstance, Vendor, VendorJob, ServiceRule,
} from './types';

let cachedPropertyId: string | null = null;

export async function getProperty(): Promise<Property | null> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('slug', PROPERTY_SLUG)
    .single();
  if (error) {
    console.error('getProperty error:', error.message);
    return null;
  }
  cachedPropertyId = data.id;
  return data as Property;
}

export async function getPropertyId(): Promise<string> {
  if (cachedPropertyId) return cachedPropertyId;
  const p = await getProperty();
  return p?.id ?? '';
}

export async function getZones(): Promise<Zone[]> {
  const propId = await getPropertyId();
  if (!propId) return [];
  const { data, error } = await supabase
    .from('zones')
    .select('*')
    .eq('property_id', propId)
    .order('sort_order', { ascending: true });
  if (error) {
    console.error('getZones error:', error.message);
    return [];
  }
  return (data ?? []) as Zone[];
}

export async function getAssets(opts: { type?: string } = {}): Promise<Asset[]> {
  const propId = await getPropertyId();
  if (!propId) return [];
  let q = supabase.from('assets').select('*, zone:zones(*)').eq('property_id', propId);
  if (opts.type) q = q.eq('asset_type', opts.type);
  const { data, error } = await q.order('name', { ascending: true });
  if (error) {
    console.error('getAssets error:', error.message);
    return [];
  }
  return (data ?? []) as Asset[];
}

export async function getPlants(): Promise<Plant[]> {
  const propId = await getPropertyId();
  if (!propId) return [];
  const { data, error } = await supabase
    .from('plants')
    .select('*, asset:assets!inner(*, zone:zones(*))')
    .eq('asset.property_id', propId)
    .order('common_name', { ascending: true });
  if (error) {
    console.error('getPlants error:', error.message);
    return [];
  }
  return (data ?? []) as Plant[];
}

export async function getPlantById(id: string): Promise<Plant | null> {
  const { data, error } = await supabase
    .from('plants')
    .select('*, asset:assets(*, zone:zones(*))')
    .eq('id', id)
    .maybeSingle();
  if (error) {
    console.error('getPlantById error:', error.message);
    return null;
  }
  return (data ?? null) as Plant | null;
}

export async function getEquipment(): Promise<Equipment[]> {
  const propId = await getPropertyId();
  if (!propId) return [];
  const { data, error } = await supabase
    .from('equipment')
    .select('*, asset:assets!inner(*, zone:zones(*))')
    .eq('asset.property_id', propId);
  if (error) {
    console.error('getEquipment error:', error.message);
    return [];
  }
  return (data ?? []) as Equipment[];
}

export async function getFacilities(): Promise<Facility[]> {
  const propId = await getPropertyId();
  if (!propId) return [];
  const { data, error } = await supabase
    .from('facilities')
    .select('*, asset:assets!inner(*, zone:zones(*))')
    .eq('asset.property_id', propId);
  if (error) {
    console.error('getFacilities error:', error.message);
    return [];
  }
  return (data ?? []) as Facility[];
}

export async function getTasks(): Promise<Task[]> {
  const propId = await getPropertyId();
  if (!propId) return [];
  const { data, error } = await supabase
    .from('tasks')
    .select('*, zone:zones(*), asset:assets(*)')
    .eq('property_id', propId)
    .order('created_at', { ascending: false });
  if (error) {
    console.error('getTasks error:', error.message);
    return [];
  }
  return (data ?? []) as Task[];
}

export async function getTaskInstance(id: string): Promise<TaskInstance | null> {
  const { data, error } = await supabase
    .from('task_instances')
    .select('*, task:tasks(*), zone:zones(*), asset:assets(*)')
    .eq('id', id)
    .maybeSingle();
  if (error) {
    console.error('getTaskInstance error:', error.message);
    return null;
  }
  return (data ?? null) as TaskInstance | null;
}

export async function getEquipmentById(id: string): Promise<Equipment | null> {
  const { data, error } = await supabase
    .from('equipment')
    .select('*, asset:assets(*, zone:zones(*))')
    .eq('id', id)
    .maybeSingle();
  if (error) {
    console.error('getEquipmentById error:', error.message);
    return null;
  }
  return (data ?? null) as Equipment | null;
}

export async function getServiceRulesForEquipment(equipmentId: string): Promise<ServiceRule[]> {
  const { data, error } = await supabase
    .from('service_rules')
    .select('*')
    .eq('equipment_id', equipmentId);
  if (error) {
    console.error('getServiceRulesForEquipment error:', error.message);
    return [];
  }
  return (data ?? []) as ServiceRule[];
}

export async function getTaskInstances(): Promise<TaskInstance[]> {
  const propId = await getPropertyId();
  if (!propId) return [];
  const { data, error } = await supabase
    .from('task_instances')
    .select('*, task:tasks(*), zone:zones(*), asset:assets(*)')
    .eq('property_id', propId)
    .order('scheduled_for_date', { ascending: true });
  if (error) {
    console.error('getTaskInstances error:', error.message);
    return [];
  }
  return (data ?? []) as TaskInstance[];
}

export async function getVendors(): Promise<Vendor[]> {
  const propId = await getPropertyId();
  if (!propId) return [];
  const { data, error } = await supabase
    .from('vendors')
    .select('*')
    .eq('property_id', propId);
  if (error) {
    console.error('getVendors error:', error.message);
    return [];
  }
  return (data ?? []) as Vendor[];
}

export async function getVendorJobs(): Promise<VendorJob[]> {
  const propId = await getPropertyId();
  if (!propId) return [];
  const { data, error } = await supabase
    .from('vendor_jobs')
    .select('*, vendor:vendors(*), zone:zones(*), asset:assets(*)')
    .eq('property_id', propId);
  if (error) {
    console.error('getVendorJobs error:', error.message);
    return [];
  }
  return (data ?? []) as VendorJob[];
}

export async function getServiceRules(): Promise<ServiceRule[]> {
  const { data, error } = await supabase.from('service_rules').select('*');
  if (error) {
    console.error('getServiceRules error:', error.message);
    return [];
  }
  return (data ?? []) as ServiceRule[];
}

export async function getDashboardData() {
  const [
    zones, assets, plants, equipment, tasks, taskInstances,
    vendors, vendorJobs, serviceRules,
  ] = await Promise.all([
    getZones(), getAssets(), getPlants(), getEquipment(),
    getTasks(), getTaskInstances(), getVendors(), getVendorJobs(), getServiceRules(),
  ]);
  return { zones, assets, plants, equipment, tasks, taskInstances, vendors, vendorJobs, serviceRules };
}
