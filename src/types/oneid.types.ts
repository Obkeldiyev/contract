export interface OneIdTokenResponse {
  scope: string;
  expires_in: number;
  token_type: string;
  refresh_token: string;
  access_token: string;
}

export interface OneIdUserResponse {
  ret_cd: string;
  valid: string;
  pin: string;
  tin?: string;
  pport_no?: string;
  first_name?: string;
  sur_name?: string;
  mid_name?: string;
  full_name?: string;
  user_id?: string;
  user_type?: string;
  email?: string;
  mob_phone_no?: string;
  birth_date?: string;
  tem_adr?: string;
  per_adr?: string;
  gd?: string;
  legal_info?: Array<{
    is_basic: boolean;
    tin?: string;
    acron_UZ?: string;
    le_tin?: string;
    le_name?: string;
  }>;
}