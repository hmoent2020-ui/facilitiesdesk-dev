import { SideBarTextType } from "./types";

export const sideBarData: SideBarTextType[] = [
  {
    id: 'facilities',
    name: 'Facilities and assets',
    type: 'folder',
    children: [
      {
        id: 'locations',
        name: 'Locations',
        type: 'folder',
        children: [
          {
            id: 'sites',
            name: 'Sites hierarchy',
            type: 'folder',
            children: [
              {
                id: 'bld-hq-15',
                name: 'BLD-HQ-15 - Headquarters',
                type: 'folder',
                children: [
                  {
                    id: 'gsdgd',
                    name: 'gsdgd - tsdsdsdf',
                    type: 'folder',
                    children: []
                  }
                ]
              }
            ]
          },
          {
            id: 'complex',
            name: 'Complex',
            type: 'file',
            subtype: 'Location Type',
            code: 'CPLX-001',
            description: 'Multi-building facility complex with shared infrastructure'
          },
          {
            id: 'building',
            name: 'Building',
            type: 'file',
            subtype: 'Location Type',
            code: 'BLDG-001',
            description: 'Individual building structure within a complex or standalone'
          },
          {
            id: 'floor',
            name: 'Floor',
            type: 'file',
            subtype: 'Location Type',
            code: 'FLR-001',
            description: 'Floor level within a building structure'
          },
          {
            id: 'unit',
            name: 'Unit',
            type: 'file',
            subtype: 'Location Type',
            code: 'UNIT-001',
            description: 'Individual unit or suite within a floor'
          },
          {
            id: 'room',
            name: 'Room',
            type: 'file',
            subtype: 'Location Type',
            code: 'ROOM-001',
            description: 'Individual room within a unit or floor'
          },
          {
            id: 'building-dossier',
            name: 'Building dossier',
            type: 'file',
            subtype: 'Document',
            code: 'DOC-BD-001',
            description: 'Complete documentation and records for building facilities'
          }
        ]
      },
      {
        id: 'elements',
        name: 'Elements',
        type: 'folder',
        children: [
          {
            id: 'service-status',
            name: 'Service status overview',
            type: 'file',
            subtype: 'Report',
            code: 'RPT-SS-001',
            description: 'Overview of all service statuses across facilities'
          }
        ]
      }
    ]
  },
  {
    id: 'basic-archives',
    name: 'Basic archives',
    type: 'folder',
    children: [
      {
        id: 'archive-docs',
        name: 'Archived Documents',
        type: 'file',
        subtype: 'Archive',
        code: 'ARC-001',
        description: 'Historical facility documents and records'
      }
    ]
  },
  {
    id: 'maintenance',
    name: 'Maintenance management',
    type: 'folder',
    children: [
      {
        id: 'work-orders',
        name: 'Work Orders',
        type: 'file',
        subtype: 'Management',
        code: 'MNT-WO-001',
        description: 'Active and scheduled maintenance work orders'
      }
    ]
  },
  {
    id: 'financial',
    name: 'Financial management',
    type: 'folder',
    children: [
      {
        id: 'budget',
        name: 'Budget Overview',
        type: 'file',
        subtype: 'Financial',
        code: 'FIN-BGT-001',
        description: 'Facility budget tracking and financial reports'
      }
    ]
  },
  {
    id: 'logistics',
    name: 'Logistics management',
    type: 'folder',
    children: [
      {
        id: 'inventory',
        name: 'Inventory',
        type: 'file',
        subtype: 'Logistics',
        code: 'LOG-INV-001',
        description: 'Facility equipment and supplies inventory'
      }
    ]
  },
  {
    id: 'energy',
    name: 'Energy management',
    type: 'folder',
    children: [
      {
        id: 'consumption',
        name: 'Energy Consumption',
        type: 'file',
        subtype: 'Energy',
        code: 'ENR-CON-001',
        description: 'Energy usage tracking and efficiency metrics'
      }
    ]
  },
  {
    id: 'configurations',
    name: 'Configurations',
    type: 'folder',
    children: [
      {
        id: 'system-settings',
        name: 'System Settings',
        type: 'file',
        subtype: 'Configuration',
        code: 'CFG-SYS-001',
        description: 'System-wide configuration and preferences'
      }
    ]
  }
];