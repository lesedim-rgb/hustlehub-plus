flowchart TB

    subgraph Internet["External / Untrusted Boundary"]
        Client["React Client"]
    end

    subgraph HustleHub["HustleHub+ Application Boundary"]
        HTTPS["HTTPS / TLS"]

        API["Node.js + Express REST API"]

        Security["Security Controls"]

        Auth["Authentication"]
        JWT["JWT Validation"]
        Validation["Input Validation"]
        Sanitisation["Input Sanitisation"]
        RBAC["Role-Based Access Control"]
        Helmet["Helmet Security Headers"]
        RateLimit["Rate Limiting"]
        Errors["Secure Error Handling"]

        Storage["Part 1 File-Based User Storage"]

        API --> Security

        Security --> Auth
        Security --> JWT
        Security --> Validation
        Security --> Sanitisation
        Security --> RBAC
        Security --> Helmet
        Security --> RateLimit
        Security --> Errors

        API --> Storage
    end

    Client -->|"HTTPS"| HTTPS
    HTTPS --> API

    Storage -. "Part 2" .-> MongoDB["MongoDB"]

    API -. "Part 2" .-> Marketplace["Gigs / Bookings / Transactions"]