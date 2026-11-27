# WorkSphere Database ER Diagram

```mermaid
erDiagram
    User ||--o{ Organization : creates
    User ||--o{ OrganizationMember : joins
    Organization ||--o{ OrganizationMember : has
    Organization ||--o{ Project : contains
    User ||--o{ Project : creates
    Project ||--o{ Team : contains
    Project ||--o{ Task : contains
    Organization ||--o{ Team : contains
    Organization ||--o{ Task : contains
    Team ||--o{ TeamMember : has
    User ||--o{ TeamMember : joins
    Team ||--o{ Task : contains
    User ||--o{ Task : creates
    Task ||--o{ TaskAssignment : has
    User ||--o{ TaskAssignment : assigned
    Task ||--o{ TaskComment : has
    User ||--o{ TaskComment : writes
    Task ||--o{ FileAttachment : has
    Organization ||--o{ ActivityLog : records
    User ||--o{ ActivityLog : performs
    User ||--o{ RefreshToken : owns
    User ||--o{ PasswordResetToken : owns
```
