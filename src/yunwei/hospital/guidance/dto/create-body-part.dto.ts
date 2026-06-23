export class CreateBodyPartDto {
  campusId?: number | null;
  partKey: string;
  partName: string;
  /** male | female | common */
  gender?: string;
  sort?: number;
  status?: boolean;
}
