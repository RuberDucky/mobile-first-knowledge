#!/bin/bash

# Reset the database to initial state for clean testing
echo "Resetting database to initial state..."

cat > db.json << 'EOF'
{
  "knowledge-entries": [
    {
      "id": "1",
      "title": "Equipment Maintenance Schedule",
      "description": "Weekly and monthly maintenance routines for production line equipment to ensure optimal performance and prevent downtime.",
      "category": "Maintenance",
      "imageUrl": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop",
      "createdAt": "2023-01-15T08:30:00Z",
      "updatedAt": "2023-01-15T08:30:00Z"
    },
    {
      "id": "2",
      "title": "Quality Control Checklist",
      "description": "Comprehensive quality control procedures for final product inspection including dimensional checks and visual inspection criteria.",
      "category": "Quality Control",
      "imageUrl": "https://images.unsplash.com/photo-1565794268391-82dbf9711c3d?w=400&h=300&fit=crop",
      "createdAt": "2023-01-10T14:15:00Z",
      "updatedAt": "2023-01-10T14:15:00Z"
    },
    {
      "id": "3",
      "title": "Safety Incident Response",
      "description": "Step-by-step procedures for responding to safety incidents on the manufacturing floor including immediate actions and reporting requirements.",
      "category": "Safety",
      "imageUrl": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      "createdAt": "2023-01-05T10:00:00Z",
      "updatedAt": "2023-01-05T10:00:00Z"
    },
    {
      "id": "4",
      "title": "Machine Calibration Process",
      "description": "Monthly calibration procedures for CNC machines including required tools and acceptable tolerance ranges.",
      "category": "Maintenance",
      "imageUrl": "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?w=400&h=300&fit=crop",
      "createdAt": "2023-01-12T16:45:00Z",
      "updatedAt": "2023-01-12T16:45:00Z"
    },
    {
      "id": "5",
      "title": "Troubleshooting Guide: Hydraulic System",
      "description": "Common hydraulic system issues and their solutions including pressure diagnostics and component replacement procedures.",
      "category": "Troubleshooting",
      "imageUrl": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop",
      "createdAt": "2023-01-08T11:20:00Z",
      "updatedAt": "2023-01-08T11:20:00Z"
    }
  ]
}
EOF

echo "Database reset complete!"