#!/bin/bash

set -e

# 必須の環境変数を確認
: "${MYSQL_DATABASE:?MYSQL_DATABASE is required}"
: "${MYSQL_ROOT_PASSWORD:?MYSQL_ROOT_PASSWORD is required}"
: "${DB_USER:?DB_USER is required}"
: "${DB_PASSWORD:?DB_PASSWORD is required}"
: "${DB_MIGRATE_USER:?DB_MIGRATE_USER is required}"
: "${DB_MIGRATE_PASSWORD:?DB_MIGRATE_PASSWORD is required}"

# DB名・ユーザー名に使用できる文字を制限
for name in "$MYSQL_DATABASE" "$DB_USER" "$DB_MIGRATE_USER"; do
  if [[ ! "$name" =~ ^[a-zA-Z0-9_]+$ ]]; then
    echo "Invalid database or user name" >&2
    exit 1
  fi
done

# SQL内で使用するパスワードの引用符を処理
app_password="${DB_PASSWORD//\'/\'\'}"
migration_password="${DB_MIGRATE_PASSWORD//\'/\'\'}"

# MySQLにrootとして接続してSQLを実行
MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql \
  --protocol=socket \
  -u root <<SQL

SET SESSION sql_mode = 'NO_BACKSLASH_ESCAPES';

CREATE USER '${DB_USER}'@'%'
IDENTIFIED BY '${app_password}';

GRANT SELECT, INSERT, UPDATE, DELETE
ON \`${MYSQL_DATABASE}\`.*
TO '${DB_USER}'@'%';

CREATE USER '${DB_MIGRATE_USER}'@'%'
IDENTIFIED BY '${migration_password}';

GRANT SELECT, INSERT, UPDATE, DELETE,
      CREATE, ALTER, DROP, INDEX, REFERENCES
ON \`${MYSQL_DATABASE}\`.*
TO '${DB_MIGRATE_USER}'@'%';

SQL

echo "Database users created successfully"