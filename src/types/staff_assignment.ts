export interface StaffAssignment {
  id: string;
  staff_id: string;
  assignment_role: 'nurse' | 'physician';
  ward_id: string;
  profile_id: string;
  created_at: string;
  updated_at: string;
}

export type CreateStaffAssignmentInput = Omit<StaffAssignment, 'id' | 'created_at' | 'updated_at'>;
export type UpdateStaffAssignmentInput = Partial<CreateStaffAssignmentInput>;
