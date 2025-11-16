export interface SideBarTextType {
  id: string;
  name: string;
  type: 'folder' | 'file';
  children?: SideBarTextType[];
  subtype?: string;
  code?: string;
  description?: string;
}
