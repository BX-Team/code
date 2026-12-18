-- Deleted BX IDs whose products may still hold data; a row goes once every product has forgotten it.
create table "pendingForget" ("userId" text not null primary key, "createdAt" text not null);
