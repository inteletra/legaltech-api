-- Helper type for User Roles
CREATE TYPE user_role_enum AS ENUM ('admin', 'lawyer', 'client');

-- Helper type for Chat Roles
CREATE TYPE chat_role_enum AS ENUM ('user', 'system', 'assistant');

-- Tenants Table
CREATE TABLE tenants (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR NOT NULL,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now()
);

-- Users Table
CREATE TABLE users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    email VARCHAR NOT NULL UNIQUE,
    password_hash VARCHAR,
    google_id VARCHAR UNIQUE,
    role user_role_enum DEFAULT 'client',
    tenant_id UUID REFERENCES tenants(id),
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now()
);

-- Chat Logs Table
CREATE TABLE chat_logs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    message TEXT NOT NULL,
    role chat_role_enum NOT NULL,
    metadata JSONB,
    user_id UUID REFERENCES users(id),
    tenant_id UUID REFERENCES tenants(id),
    created_at TIMESTAMP DEFAULT now()
);

-- Document Embeddings Table (used by LangChain PGVectorStore)
CREATE TABLE document_embeddings (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    content TEXT,
    metadata JSONB,
    embedding VECTOR(768) -- Dimension for text-embedding-004
);
