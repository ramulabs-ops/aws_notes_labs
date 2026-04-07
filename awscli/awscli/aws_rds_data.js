window.awsCliDataChunk = {
  "rds": {
    "label": "Rds",
    "actions": {
      "add-option-to-option-group": {
        "options": [
          "--option-group-name",
          "--apply-immediately",
          "--options",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds add-option-to-option-group --option-group-name myoptiongroup --options OptionName=OEM,Port=5500,DBSecurityGroupMemberships=default --apply-immediately"
        ]
      },
      "add-role-to-db-cluster": {
        "options": [
          "--db-cluster-identifier",
          "--role-arn",
          "--feature-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds add-role-to-db-cluster --db-cluster-identifier mydbcluster --role-arn arn:aws:iam::123456789012:role/RDSLoadFromS3"
        ]
      },
      "add-role-to-db-instance": {
        "options": [
          "--db-instance-identifier",
          "--role-arn",
          "--feature-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds add-role-to-db-instance --db-instance-identifier test-instance --feature-name S3_INTEGRATION --role-arn arn:aws:iam::111122223333:role/rds-s3-integration-role"
        ]
      },
      "add-source-identifier-to-subscription": {
        "options": [
          "--subscription-name",
          "--source-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds add-source-identifier-to-subscription --subscription-name my-instance-events --source-identifier test-instance-repl"
        ]
      },
      "add-tags-to-resource": {
        "options": [
          "--resource-name",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds add-tags-to-resource --resource-name arn:aws:rds:us-east-1:123456789012:db:database-mysql --tags \"[{ \"Key \": \"Name \", \"Value \": \"MyDatabase \"},{ \"Key \": \"Environment \", \"Value \": \"test \"}]\""
        ]
      },
      "apply-pending-maintenance-action": {
        "options": [
          "--resource-identifier",
          "--apply-action",
          "--opt-in-type",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds apply-pending-maintenance-action --resource-identifier arn:aws:rds:us-east-1:123456789012:cluster:my-db-cluster --apply-action system-update --opt-in-type immediate"
        ]
      },
      "authorize-db-security-group-ingress": {
        "options": [
          "--db-security-group-name",
          "--cidrip",
          "--ec2-security-group-name",
          "--ec2-security-group-id",
          "--ec2-security-group-owner-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds authorize-db-security-group-ingress --db-security-group-name default --cidrip 192.0.2.0/24"
        ]
      },
      "backtrack-db-cluster": {
        "options": [
          "--db-cluster-identifier",
          "--backtrack-to",
          "--force",
          "--use-earliest-time-on-point-in-time-unavailable",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds backtrack-db-cluster --db-cluster-identifier sample-cluster --backtrack-to 2018-03-19T10:00:00+00:00"
        ]
      },
      "cancel-export-task": {
        "options": [
          "--export-task-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds cancel-export-task --export-task-identifier my-s3-export-1"
        ]
      },
      "copy-db-cluster-parameter-group": {
        "options": [
          "--source-db-cluster-parameter-group-identifier",
          "--target-db-cluster-parameter-group-identifier",
          "--target-db-cluster-parameter-group-description",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds copy-db-cluster-parameter-group --source-db-cluster-parameter-group-identifier mydbclusterpg --target-db-cluster-parameter-group-identifier mydbclusterpgcopy --target-db-cluster-parameter-group-description \"Copy of mydbclusterpg parameter group\""
        ]
      },
      "copy-db-cluster-snapshot": {
        "options": [
          "--source-db-cluster-snapshot-identifier",
          "--target-db-cluster-snapshot-identifier",
          "--kms-key-id",
          "--pre-signed-url",
          "--copy-tags",
          "--tags",
          "--source-region",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds copy-db-cluster-snapshot --source-db-cluster-snapshot-identifier arn:aws:rds:us-east-1:123456789012:cluster-snapshot:rds:myaurora-2019-06-04-09-16 --target-db-cluster-snapshot-identifier myclustersnapshotcopy --copy-tags"
        ]
      },
      "copy-db-parameter-group": {
        "options": [
          "--source-db-parameter-group-identifier",
          "--target-db-parameter-group-identifier",
          "--target-db-parameter-group-description",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds copy-db-parameter-group --source-db-parameter-group-identifier mydbpg --target-db-parameter-group-identifier mydbpgcopy --target-db-parameter-group-description \"Copy of mydbpg parameter group\""
        ]
      },
      "copy-db-snapshot": {
        "options": [
          "--source-db-snapshot-identifier",
          "--target-db-snapshot-identifier",
          "--kms-key-id",
          "--tags",
          "--copy-tags",
          "--pre-signed-url",
          "--option-group-name",
          "--target-custom-availability-zone",
          "--copy-option-group",
          "--source-region",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds copy-db-snapshot --source-db-snapshot-identifier rds:database-mysql-2019-06-06-08-38 --target-db-snapshot-identifier mydbsnapshotcopy"
        ]
      },
      "copy-option-group": {
        "options": [
          "--source-option-group-identifier",
          "--target-option-group-identifier",
          "--target-option-group-description",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds copy-option-group --source-option-group-identifier myoptiongroup --target-option-group-identifier new-option-group --target-option-group-description \"My option group copy\""
        ]
      },
      "create-blue-green-deployment": {
        "options": [
          "--blue-green-deployment-name",
          "--source",
          "--target-engine-version",
          "--target-db-parameter-group-name",
          "--target-db-cluster-parameter-group-name",
          "--tags",
          "--target-db-instance-class",
          "--upgrade-target-storage-config",
          "--target-iops",
          "--target-storage-type",
          "--target-allocated-storage",
          "--target-storage-throughput",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-blue-green-deployment --blue-green-deployment-name bgd-cli-test-instance --source arn:aws:rds:us-east-1:123456789012:db:my-db-instance --target-engine-version 8.0 --target-db-parameter-group-name mysql-80-group",
          "aws rds create-blue-green-deployment --blue-green-deployment-name my-blue-green-deployment --source arn:aws:rds:us-east-1:123456789012:cluster:my-aurora-mysql-cluster --target-engine-version 8.0 --target-db-cluster-parameter-group-name ams-80-binlog-enabled --target-db-parameter-group-name mysql-80-cluster-group"
        ]
      },
      "create-custom-db-engine-version": {
        "options": [
          "--engine",
          "--engine-version",
          "--database-installation-files-s3-bucket-name",
          "--database-installation-files-s3-prefix",
          "--image-id",
          "--kms-key-id",
          "--description",
          "--manifest",
          "--tags",
          "--source-custom-db-engine-version-identifier",
          "--use-aws-provided-latest-image",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-db-cluster": {
        "options": [
          "--availability-zones",
          "--backup-retention-period",
          "--character-set-name",
          "--database-name",
          "--db-cluster-identifier",
          "--db-cluster-parameter-group-name",
          "--vpc-security-group-ids",
          "--db-subnet-group-name",
          "--engine",
          "--engine-version",
          "--query",
          "--port",
          "--master-username",
          "--master-user-password",
          "--option-group-name",
          "--preferred-backup-window",
          "--preferred-maintenance-window",
          "--replication-source-identifier",
          "--tags",
          "--storage-encrypted",
          "--kms-key-id",
          "--pre-signed-url",
          "--enable-iam-database-authentication",
          "--backtrack-window",
          "--enable-cloudwatch-logs-exports",
          "--engine-mode",
          "--scaling-configuration",
          "--rds-custom-cluster-configuration",
          "--deletion-protection",
          "--global-cluster-identifier",
          "--enable-http-endpoint",
          "--copy-tags-to-snapshot",
          "--domain",
          "--domain-iam-role-name",
          "--enable-global-write-forwarding",
          "--db-cluster-instance-class",
          "--allocated-storage",
          "--storage-type",
          "--iops",
          "--publicly-accessible",
          "--auto-minor-version-upgrade",
          "--monitoring-interval",
          "--monitoring-role-arn",
          "--database-insights-mode",
          "--enable-performance-insights",
          "--performance-insights-kms-key-id",
          "--performance-insights-retention-period",
          "--enable-limitless-database",
          "--serverless-v2-scaling-configuration",
          "--network-type",
          "--cluster-scalability-type",
          "--db-system-id",
          "--manage-master-user-password",
          "--master-user-secret-kms-key-id",
          "--enable-local-write-forwarding",
          "--ca-certificate-identifier",
          "--engine-lifecycle-support",
          "--source-region",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-db-cluster --db-cluster-identifier sample-cluster --engine aurora-mysql --engine-version 5.7 --master-username admin --master-user-password secret99 --db-subnet-group-name default --vpc-security-group-ids sg-0b9130572daf3dc16",
          "aws rds create-db-cluster --db-cluster-identifier sample-pg-cluster --engine aurora-postgresql --master-username master --master-user-password secret99 --db-subnet-group-name default --vpc-security-group-ids sg-0b9130572daf3dc16"
        ]
      },
      "create-db-cluster-endpoint": {
        "options": [
          "--db-cluster-identifier",
          "--db-cluster-endpoint-identifier",
          "--endpoint-type",
          "--static-members",
          "--excluded-members",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-db-cluster-endpoint --db-cluster-endpoint-identifier mycustomendpoint --endpoint-type reader --db-cluster-identifier mydbcluster --static-members dbinstance1 dbinstance2"
        ]
      },
      "create-db-cluster-parameter-group": {
        "options": [
          "--db-cluster-parameter-group-name",
          "--db-parameter-group-family",
          "--description",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-db-cluster-parameter-group --db-cluster-parameter-group-name mydbclusterparametergroup --db-parameter-group-family aurora5.6 --description \"My new cluster parameter group\""
        ]
      },
      "create-db-cluster-snapshot": {
        "options": [
          "--db-cluster-snapshot-identifier",
          "--db-cluster-identifier",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-db-cluster-snapshot --db-cluster-identifier mydbcluster --db-cluster-snapshot-identifier mydbclustersnapshot"
        ]
      },
      "create-db-instance": {
        "options": [
          "--db-name",
          "--db-instance-identifier",
          "--allocated-storage",
          "--db-instance-class",
          "--engine",
          "--master-username",
          "--master-user-password",
          "--db-security-groups",
          "--vpc-security-group-ids",
          "--availability-zone",
          "--db-subnet-group-name",
          "--preferred-maintenance-window",
          "--db-parameter-group-name",
          "--backup-retention-period",
          "--preferred-backup-window",
          "--port",
          "--multi-az",
          "--engine-version",
          "--auto-minor-version-upgrade",
          "--license-model",
          "--iops",
          "--option-group-name",
          "--character-set-name",
          "--nchar-character-set-name",
          "--publicly-accessible",
          "--tags",
          "--db-cluster-identifier",
          "--storage-type",
          "--tde-credential-arn",
          "--tde-credential-password",
          "--storage-encrypted",
          "--kms-key-id",
          "--domain",
          "--domain-fqdn",
          "--domain-ou",
          "--domain-auth-secret-arn",
          "--domain-dns-ips",
          "--copy-tags-to-snapshot",
          "--monitoring-interval",
          "--monitoring-role-arn",
          "--domain-iam-role-name",
          "--promotion-tier",
          "--timezone",
          "--enable-iam-database-authentication",
          "--database-insights-mode",
          "--enable-performance-insights",
          "--performance-insights-kms-key-id",
          "--performance-insights-retention-period",
          "--enable-cloudwatch-logs-exports",
          "--processor-features",
          "--deletion-protection",
          "--max-allocated-storage",
          "--enable-customer-owned-ip",
          "--custom-iam-instance-profile",
          "--backup-target",
          "--network-type",
          "--storage-throughput",
          "--manage-master-user-password",
          "--master-user-secret-kms-key-id",
          "--ca-certificate-identifier",
          "--db-system-id",
          "--dedicated-log-volume",
          "--multi-tenant",
          "--engine-lifecycle-support",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-db-instance --db-instance-identifier test-mysql-instance --db-instance-class db.t3.micro --engine mysql --master-username admin --master-user-password secret99 --allocated-storage 20"
        ]
      },
      "create-db-instance-read-replica": {
        "options": [
          "--db-instance-identifier",
          "--source-db-instance-identifier",
          "--db-instance-class",
          "--availability-zone",
          "--port",
          "--multi-az",
          "--auto-minor-version-upgrade",
          "--iops",
          "--option-group-name",
          "--db-parameter-group-name",
          "--publicly-accessible",
          "--tags",
          "--db-subnet-group-name",
          "--vpc-security-group-ids",
          "--storage-type",
          "--copy-tags-to-snapshot",
          "--monitoring-interval",
          "--monitoring-role-arn",
          "--kms-key-id",
          "--pre-signed-url",
          "--enable-iam-database-authentication",
          "--database-insights-mode",
          "--enable-performance-insights",
          "--performance-insights-kms-key-id",
          "--performance-insights-retention-period",
          "--enable-cloudwatch-logs-exports",
          "--processor-features",
          "--use-default-processor-features",
          "--deletion-protection",
          "--domain",
          "--domain-iam-role-name",
          "--domain-fqdn",
          "--domain-ou",
          "--domain-auth-secret-arn",
          "--domain-dns-ips",
          "--replica-mode",
          "--max-allocated-storage",
          "--custom-iam-instance-profile",
          "--network-type",
          "--storage-throughput",
          "--enable-customer-owned-ip",
          "--allocated-storage",
          "--source-db-cluster-identifier",
          "--dedicated-log-volume",
          "--upgrade-storage-config",
          "--ca-certificate-identifier",
          "--source-region",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-db-instance-read-replica --db-instance-identifier test-instance-repl --source-db-instance-identifier test-instance"
        ]
      },
      "create-db-parameter-group": {
        "options": [
          "--db-parameter-group-name",
          "--db-parameter-group-family",
          "--description",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-db-parameter-group --db-parameter-group-name mydbparametergroup --db-parameter-group-family MySQL5.6 --description \"My new parameter group\""
        ]
      },
      "create-db-proxy": {
        "options": [
          "--db-proxy-name",
          "--engine-family",
          "--auth",
          "--role-arn",
          "--vpc-subnet-ids",
          "--vpc-security-group-ids",
          "--require-tls",
          "--idle-client-timeout",
          "--debug-logging",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-db-proxy --db-proxy-name proxyExample --engine-family MYSQL --auth Description=\"proxydescription1\",AuthScheme=\"SECRETS\",SecretArn=\"arn:aws:secretsmanager:us-west-2:123456789123:secret:secretName-1234f\",IAMAuth=\"DISABLED\",ClientPasswordAuthType=\"MYSQL_NATIVE_PASSWORD\" --role-arn arn:aws:iam::123456789123:role/ProxyRole --vpc-subnet-ids subnetgroup1 subnetgroup2"
        ]
      },
      "create-db-proxy-endpoint": {
        "options": [
          "--db-proxy-name",
          "--db-proxy-endpoint-name",
          "--vpc-subnet-ids",
          "--vpc-security-group-ids",
          "--target-role",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-db-proxy-endpoint --db-proxy-name proxyExample --db-proxy-endpoint-name \"proxyep1\" --vpc-subnet-ids subnetgroup1 subnetgroup2"
        ]
      },
      "create-db-security-group": {
        "options": [
          "--db-security-group-name",
          "--db-security-group-description",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-db-security-group --db-security-group-name mysecgroup --db-security-group-description \"My Test Security Group\""
        ]
      },
      "create-db-shard-group": {
        "options": [
          "--db-shard-group-identifier",
          "--db-cluster-identifier",
          "--compute-redundancy",
          "--max-acu",
          "--min-acu",
          "--publicly-accessible",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-db-cluster --db-cluster-identifier my-sv2-cluster --engine aurora-postgresql --engine-version 15.2-limitless --storage-type aurora-iopt1 --serverless-v2-scaling-configuration MinCapacity=2,MaxCapacity=16 --enable-limitless-database --master-username myuser --master-user-password mypassword --enable-cloudwatch-logs-exports postgresql",
          "aws rds create-db-instance --db-instance-identifier my-sv2-instance --db-cluster-identifier my-sv2-cluster --engine aurora-postgresql --db-instance-class db.serverless",
          "aws rds create-db-shard-group --db-shard-group-identifier my-db-shard-group --db-cluster-identifier my-sv2-cluster --max-acu 768"
        ]
      },
      "create-db-snapshot": {
        "options": [
          "--db-snapshot-identifier",
          "--db-instance-identifier",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-db-snapshot --db-instance-identifier database-mysql --db-snapshot-identifier mydbsnapshot"
        ]
      },
      "create-db-subnet-group": {
        "options": [
          "--db-subnet-group-name",
          "--db-subnet-group-description",
          "--subnet-ids",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-db-subnet-group --db-subnet-group-name mysubnetgroup --db-subnet-group-description \"test DB subnet group\" --subnet-ids '[\"subnet-0a1dc4e1a6f123456\",\"subnet-070dd7ecb3aaaaaaa\",\"subnet-00f5b198bc0abcdef\"]'"
        ]
      },
      "create-event-subscription": {
        "options": [
          "--subscription-name",
          "--sns-topic-arn",
          "--source-type",
          "--event-categories",
          "--source-ids",
          "--enabled",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-event-subscription --subscription-name my-instance-events --source-type db-instance --event-categories '[\"backup\",\"recovery\"]' --sns-topic-arn arn:aws:sns:us-east-1:123456789012:interesting-events"
        ]
      },
      "create-global-cluster": {
        "options": [
          "--global-cluster-identifier",
          "--source-db-cluster-identifier",
          "--engine",
          "--engine-version",
          "--engine-lifecycle-support",
          "--deletion-protection",
          "--database-name",
          "--storage-encrypted",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-global-cluster --global-cluster-identifier myglobalcluster --engine aurora-mysql"
        ]
      },
      "create-integration": {
        "options": [
          "--source-arn",
          "--target-arn",
          "--integration-name",
          "--kms-key-id",
          "--additional-encryption-context",
          "--tags",
          "--data-filter",
          "--description",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-option-group": {
        "options": [
          "--option-group-name",
          "--engine-name",
          "--major-engine-version",
          "--option-group-description",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds create-option-group --option-group-name MyOptionGroup --engine-name oracle-ee --major-engine-version 11.2 --option-group-description \"Oracle Database Manager Database Control\""
        ]
      },
      "create-tenant-database": {
        "options": [
          "--db-instance-identifier",
          "--tenant-db-name",
          "--master-username",
          "--master-user-password",
          "--character-set-name",
          "--nchar-character-set-name",
          "--manage-master-user-password",
          "--master-user-secret-kms-key-id",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-blue-green-deployment": {
        "options": [
          "--blue-green-deployment-identifier",
          "--delete-target",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-blue-green-deployment --blue-green-deployment-identifier bgd-v53303651eexfake --delete-target",
          "aws rds delete-blue-green-deployment --blue-green-deployment-identifier bgd-wi89nwzglccsfake --delete-target"
        ]
      },
      "delete-custom-db-engine-version": {
        "options": [
          "--engine",
          "--engine-version",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-db-cluster": {
        "options": [
          "--db-cluster-identifier",
          "--skip-final-snapshot",
          "--final-db-snapshot-identifier",
          "--delete-automated-backups",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-db-instance --db-instance-identifier database-3",
          "aws rds delete-db-cluster --db-cluster-identifier mycluster --no-skip-final-snapshot --final-db-snapshot-identifier mycluster-final-snapshot"
        ]
      },
      "delete-db-cluster-automated-backup": {
        "options": [
          "--db-cluster-resource-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-db-cluster-endpoint": {
        "options": [
          "--db-cluster-endpoint-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-db-cluster-endpoint --db-cluster-endpoint-identifier mycustomendpoint"
        ]
      },
      "delete-db-cluster-parameter-group": {
        "options": [
          "--db-cluster-parameter-group-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-db-cluster-parameter-group --db-cluster-parameter-group-name mydbclusterparametergroup"
        ]
      },
      "delete-db-cluster-snapshot": {
        "options": [
          "--db-cluster-snapshot-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-db-cluster-snapshot --db-cluster-snapshot-identifier mydbclustersnapshot"
        ]
      },
      "delete-db-instance": {
        "options": [
          "--db-instance-identifier",
          "--skip-final-snapshot",
          "--final-db-snapshot-identifier",
          "--delete-automated-backups",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-db-instance --db-instance-identifier test-instance --final-db-snapshot-identifier test-instance-final-snap"
        ]
      },
      "delete-db-instance-automated-backup": {
        "options": [
          "--dbi-resource-id",
          "--db-instance-automated-backups-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-db-instance-automated-backup --db-instance-automated-backups-arn \"arn:aws:rds:us-west-2:123456789012:auto-backup:ab-jkib2gfq5rv7replzadausbrktni2bn4example\""
        ]
      },
      "delete-db-parameter-group": {
        "options": [
          "--db-parameter-group-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-db-parameter-group --db-parameter-group-name mydbparametergroup"
        ]
      },
      "delete-db-proxy": {
        "options": [
          "--db-proxy-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-db-proxy --db-proxy-name proxyExample"
        ]
      },
      "delete-db-proxy-endpoint": {
        "options": [
          "--db-proxy-endpoint-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-db-proxy-endpoint --db-proxy-endpoint-name proxyEP1"
        ]
      },
      "delete-db-security-group": {
        "options": [
          "--db-security-group-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-db-security-group --db-security-group-name mysecuritygroup"
        ]
      },
      "delete-db-shard-group": {
        "options": [
          "--db-shard-group-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-db-shard-group --db-shard-group-identifier limitless-test-shard-grp",
          "aws rds delete-db-shard-group --db-shard-group-identifier limitless-test-shard-grp"
        ]
      },
      "delete-db-snapshot": {
        "options": [
          "--db-snapshot-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-db-snapshot --db-snapshot-identifier mydbsnapshot"
        ]
      },
      "delete-db-subnet-group": {
        "options": [
          "--db-subnet-group-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-db-subnet-group --db-subnet-group-name mysubnetgroup"
        ]
      },
      "delete-event-subscription": {
        "options": [
          "--subscription-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-event-subscription --subscription-name my-instance-events"
        ]
      },
      "delete-global-cluster": {
        "options": [
          "--global-cluster-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-global-cluster --global-cluster-identifier myglobalcluster"
        ]
      },
      "delete-integration": {
        "options": [
          "--integration-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-option-group": {
        "options": [
          "--option-group-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds delete-option-group --option-group-name myoptiongroup"
        ]
      },
      "delete-tenant-database": {
        "options": [
          "--db-instance-identifier",
          "--tenant-db-name",
          "--skip-final-snapshot",
          "--final-db-snapshot-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "deregister-db-proxy-targets": {
        "options": [
          "--db-proxy-name",
          "--target-group-name",
          "--db-instance-identifiers",
          "--db-cluster-identifiers",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds deregister-db-proxy-targets --db-proxy-name proxyExample --db-instance-identifiers database-1"
        ]
      },
      "describe-account-attributes": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-account-attributes"
        ]
      },
      "describe-blue-green-deployments": {
        "options": [
          "--blue-green-deployment-identifier",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-blue-green-deployments --blue-green-deployment-identifier bgd-v53303651eexfake",
          "aws rds describe-blue-green-deployments --blue-green-deployment-identifier bgd-wi89nwzglccsfake",
          "aws rds describe-blue-green-deployments --blue-green-deployment-identifier bgd-wi89nwzglccsfake",
          "aws rds describe-blue-green-deployments"
        ]
      },
      "describe-certificates": {
        "options": [
          "--certificate-identifier",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-certificates"
        ]
      },
      "describe-db-cluster-automated-backups": {
        "options": [
          "--db-cluster-resource-id",
          "--db-cluster-identifier",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-db-cluster-backtracks": {
        "options": [
          "--db-cluster-identifier",
          "--backtrack-identifier",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-cluster-backtracks --db-cluster-identifier mydbcluster"
        ]
      },
      "describe-db-cluster-endpoints": {
        "options": [
          "--db-cluster-identifier",
          "--db-cluster-endpoint-identifier",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-cluster-endpoints",
          "aws rds describe-db-cluster-endpoints --db-cluster-identifier serverless-cluster"
        ]
      },
      "describe-db-cluster-parameter-groups": {
        "options": [
          "--db-cluster-parameter-group-name",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-cluster-parameter-groups"
        ]
      },
      "describe-db-cluster-parameters": {
        "options": [
          "--db-cluster-parameter-group-name",
          "--source",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-cluster-parameters --db-cluster-parameter-group-name mydbclusterpg",
          "aws rds describe-db-cluster-parameters --db-cluster-parameter-group-name default.aurora-mysql5.7 --query 'Parameters[].{ParameterName:ParameterName}'",
          "aws rds describe-db-cluster-parameters --db-cluster-parameter-group-name default.aurora-mysql5.7 --query 'Parameters[].{ParameterName:ParameterName,IsModifiable:IsModifiable} | [?IsModifiable == `true`]'",
          "aws rds describe-db-cluster-parameters --db-cluster-parameter-group-name default.aurora-mysql5.7 --query 'Parameters[].{ParameterName:ParameterName,DataType:DataType,IsModifiable:IsModifiable} | [?DataType == `boolean`] | [?IsModifiable == `true`]'"
        ]
      },
      "describe-db-cluster-snapshot-attributes": {
        "options": [
          "--db-cluster-snapshot-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-cluster-snapshot-attributes --db-cluster-snapshot-identifier myclustersnapshot"
        ]
      },
      "describe-db-cluster-snapshots": {
        "options": [
          "--db-cluster-identifier",
          "--db-cluster-snapshot-identifier",
          "--snapshot-type",
          "--filters",
          "--include-shared",
          "--include-public",
          "--db-cluster-resource-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-cluster-snapshots --db-cluster-identifier mydbcluster"
        ]
      },
      "describe-db-clusters": {
        "options": [
          "--db-cluster-identifier",
          "--filters",
          "--include-shared",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-clusters --db-cluster-identifier mydbcluster",
          "aws rds describe-db-clusters --query 'DBClusters[].{DBClusterIdentifier:DBClusterIdentifier,Endpoint:Endpoint,ReaderEndpoint:ReaderEndpoint}'",
          "aws rds describe-db-clusters --query 'DBClusters[].{DBClusterIdentifier:DBClusterIdentifier,Engine:Engine} | [?Engine == `aurora-postgresql`]'"
        ]
      },
      "describe-db-engine-versions": {
        "options": [
          "--engine",
          "--engine-version",
          "--db-parameter-group-family",
          "--filters",
          "--default-only",
          "--list-supported-character-sets",
          "--list-supported-timezones",
          "--include-all",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-engine-versions --engine mysql"
        ]
      },
      "describe-db-instance-automated-backups": {
        "options": [
          "--dbi-resource-id",
          "--db-instance-identifier",
          "--filters",
          "--db-instance-automated-backups-arn",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-instance-automated-backups --db-instance-identifier new-orcl-db"
        ]
      },
      "describe-db-instances": {
        "options": [
          "--db-instance-identifier",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-instances --db-instance-identifier mydbinstancecf"
        ]
      },
      "describe-db-log-files": {
        "options": [
          "--db-instance-identifier",
          "--filename-contains",
          "--file-last-written",
          "--file-size",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-log-files -"
        ]
      },
      "describe-db-major-engine-versions": {
        "options": [
          "--engine",
          "--major-engine-version",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-db-parameter-groups": {
        "options": [
          "--db-parameter-group-name",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-parameter-groups"
        ]
      },
      "describe-db-parameters": {
        "options": [
          "--db-parameter-group-name",
          "--source",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-parameters --db-parameter-group-name mydbpg"
        ]
      },
      "describe-db-proxies": {
        "options": [
          "--db-proxy-name",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-proxies"
        ]
      },
      "describe-db-proxy-endpoints": {
        "options": [
          "--db-proxy-name",
          "--db-proxy-endpoint-name",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-proxy-endpoints"
        ]
      },
      "describe-db-proxy-target-groups": {
        "options": [
          "--db-proxy-name",
          "--target-group-name",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-proxy-target-groups --db-proxy-name proxyExample"
        ]
      },
      "describe-db-proxy-targets": {
        "options": [
          "--db-proxy-name",
          "--target-group-name",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-proxy-targets --db-proxy-name proxyExample"
        ]
      },
      "describe-db-recommendations": {
        "options": [
          "--last-updated-after",
          "--last-updated-before",
          "--locale",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-recommendations",
          "aws rds describe-db-recommendations --filters Name=severity,Values=high",
          "aws rds describe-db-recommendations --filters Name=dbi-resource-id,Values=database-1",
          "aws rds describe-db-recommendations --filters Name=status,Values=active"
        ]
      },
      "describe-db-security-groups": {
        "options": [
          "--db-security-group-name",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-security-groups"
        ]
      },
      "describe-db-shard-groups": {
        "options": [
          "--db-shard-group-identifier",
          "--filters",
          "--marker",
          "--max-records",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-shard-groups"
        ]
      },
      "describe-db-snapshot-attributes": {
        "options": [
          "--db-snapshot-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-snapshot-attributes --db-snapshot-identifier mydbsnapshot"
        ]
      },
      "describe-db-snapshot-tenant-databases": {
        "options": [
          "--db-instance-identifier",
          "--db-snapshot-identifier",
          "--snapshot-type",
          "--filters",
          "--dbi-resource-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-db-snapshots": {
        "options": [
          "--db-instance-identifier",
          "--db-snapshot-identifier",
          "--snapshot-type",
          "--filters",
          "--include-shared",
          "--include-public",
          "--dbi-resource-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-snapshots --db-snapshot-identifier mydbsnapshot",
          "aws rds describe-db-snapshots --snapshot-type manual --query \"length(*[].{DBSnapshots:SnapshotType})\" --region eu-central-1"
        ]
      },
      "describe-db-subnet-groups": {
        "options": [
          "--db-subnet-group-name",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-db-subnet-groups"
        ]
      },
      "describe-engine-default-cluster-parameters": {
        "options": [
          "--db-parameter-group-family",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-engine-default-cluster-parameters --db-parameter-group-family aurora-mysql5.7"
        ]
      },
      "describe-engine-default-parameters": {
        "options": [
          "--db-parameter-group-family",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-engine-default-parameters --db-parameter-group-family mysql5.7"
        ]
      },
      "describe-event-categories": {
        "options": [
          "--source-type",
          "--filters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-event-categories"
        ]
      },
      "describe-event-subscriptions": {
        "options": [
          "--subscription-name",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-event-subscriptions"
        ]
      },
      "describe-events": {
        "options": [
          "--source-identifier",
          "--source-type",
          "--start-time",
          "--end-time",
          "--duration",
          "--event-categories",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-events --source-identifier test-instance --source-type db-instance"
        ]
      },
      "describe-export-tasks": {
        "options": [
          "--export-task-identifier",
          "--source-arn",
          "--filters",
          "--source-type",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-export-tasks"
        ]
      },
      "describe-global-clusters": {
        "options": [
          "--global-cluster-identifier",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-global-clusters"
        ]
      },
      "describe-integrations": {
        "options": [
          "--integration-identifier",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-option-group-options": {
        "options": [
          "--engine-name",
          "--major-engine-version",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-option-group-options --engine-name oracle-ee --major-engine-version 19 --max-items 2"
        ]
      },
      "describe-option-groups": {
        "options": [
          "--option-group-name",
          "--filters",
          "--engine-name",
          "--major-engine-version",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-option-groups --engine-name oracle-ee --major-engine-version 19"
        ]
      },
      "describe-orderable-db-instance-options": {
        "options": [
          "--engine",
          "--engine-version",
          "--db-instance-class",
          "--license-model",
          "--availability-zone-group",
          "--vpc",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-orderable-db-instance-options --engine mysql"
        ]
      },
      "describe-pending-maintenance-actions": {
        "options": [
          "--resource-identifier",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-pending-maintenance-actions"
        ]
      },
      "describe-reserved-db-instances": {
        "options": [
          "--reserved-db-instance-id",
          "--reserved-db-instances-offering-id",
          "--db-instance-class",
          "--duration",
          "--product-description",
          "--offering-type",
          "--multi-az",
          "--lease-id",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-reserved-db-instances"
        ]
      },
      "describe-reserved-db-instances-offerings": {
        "options": [
          "--reserved-db-instances-offering-id",
          "--db-instance-class",
          "--duration",
          "--product-description",
          "--offering-type",
          "--multi-az",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-reserved-db-instances-offerings --product-description oracle"
        ]
      },
      "describe-source-regions": {
        "options": [
          "--region-name",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-source-regions --region us-east-1"
        ]
      },
      "describe-tenant-databases": {
        "options": [
          "--db-instance-identifier",
          "--tenant-db-name",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-valid-db-instance-modifications": {
        "options": [
          "--db-instance-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds describe-valid-db-instance-modifications --db-instance-identifier test-instance"
        ]
      },
      "disable-http-endpoint": {
        "options": [
          "--resource-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "download-db-log-file-portion": {
        "options": [
          "--db-instance-identifier",
          "--log-file-name",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds download-db-log-file-portion --db-instance-identifier test-instance --log-file-name log.txt --output text > tail.txt",
          "aws rds download-db-log-file-portion --db-instance-identifier test-instance --log-file-name log.txt --starting-token 0 --output text > full.txt"
        ]
      },
      "enable-http-endpoint": {
        "options": [
          "--resource-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "failover-db-cluster": {
        "options": [
          "--db-cluster-identifier",
          "--target-db-instance-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "failover-global-cluster": {
        "options": [
          "--global-cluster-identifier",
          "--target-db-cluster-identifier",
          "--allow-data-loss",
          "--switchover",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "generate-db-auth-token": {
        "options": [
          "--hostname",
          "--port",
          "--username"
        ],
        "examples": [
          "aws rds generate-db-auth-token --hostname mydb.123456789012.us-east-1.rds.amazonaws.com --port 3306 --region us-east-1 --username db_user"
        ]
      },
      "help": {
        "options": [],
        "examples": []
      },
      "list-tags-for-resource": {
        "options": [
          "--resource-name",
          "--filters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds list-tags-for-resource --resource-name arn:aws:rds:us-east-1:123456789012:db:orcl1"
        ]
      },
      "modify-activity-stream": {
        "options": [
          "--resource-arn",
          "--audit-policy-state",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "modify-certificates": {
        "options": [
          "--certificate-identifier",
          "--remove-customer-override",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-certificates --certificate-identifier rds-ca-2019"
        ]
      },
      "modify-current-db-cluster-capacity": {
        "options": [
          "--db-cluster-identifier",
          "--capacity",
          "--seconds-before-timeout",
          "--timeout-action",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-current-db-cluster-capacity --db-cluster-identifier mydbcluster --capacity 8"
        ]
      },
      "modify-custom-db-engine-version": {
        "options": [
          "--engine",
          "--engine-version",
          "--description",
          "--status",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "modify-db-cluster": {
        "options": [
          "--db-cluster-identifier",
          "--new-db-cluster-identifier",
          "--apply-immediately",
          "--backup-retention-period",
          "--db-cluster-parameter-group-name",
          "--vpc-security-group-ids",
          "--port",
          "--master-user-password",
          "--option-group-name",
          "--preferred-backup-window",
          "--preferred-maintenance-window",
          "--enable-iam-database-authentication",
          "--backtrack-window",
          "--cloudwatch-logs-export-configuration",
          "--engine-version",
          "--query",
          "--allow-major-version-upgrade",
          "--db-instance-parameter-group-name",
          "--domain",
          "--domain-iam-role-name",
          "--scaling-configuration",
          "--deletion-protection",
          "--enable-http-endpoint",
          "--copy-tags-to-snapshot",
          "--enable-global-write-forwarding",
          "--db-cluster-instance-class",
          "--allocated-storage",
          "--storage-type",
          "--iops",
          "--auto-minor-version-upgrade",
          "--monitoring-interval",
          "--monitoring-role-arn",
          "--database-insights-mode",
          "--enable-performance-insights",
          "--performance-insights-kms-key-id",
          "--performance-insights-retention-period",
          "--serverless-v2-scaling-configuration",
          "--network-type",
          "--manage-master-user-password",
          "--rotate-master-user-password",
          "--master-user-secret-kms-key-id",
          "--engine-mode",
          "--allow-engine-mode-change",
          "--enable-local-write-forwarding",
          "--aws-backup-recovery-point-arn",
          "--enable-limitless-database",
          "--ca-certificate-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-db-cluster --db-cluster-identifier cluster-2 --backup-retention-period 14 --master-user-password newpassword99 --apply-immediately",
          "aws rds modify-db-cluster --db-cluster-identifier dbName --vpc-security-group-ids sg-ID"
        ]
      },
      "modify-db-cluster-endpoint": {
        "options": [
          "--db-cluster-endpoint-identifier",
          "--endpoint-type",
          "--static-members",
          "--excluded-members",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-db-cluster-endpoint --db-cluster-endpoint-identifier mycustomendpoint --static-members dbinstance1 dbinstance2 dbinstance3"
        ]
      },
      "modify-db-cluster-parameter-group": {
        "options": [
          "--db-cluster-parameter-group-name",
          "--parameters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-db-cluster-parameter-group --db-cluster-parameter-group-name mydbclusterpg --parameters \"ParameterName=server_audit_logging,ParameterValue=1,ApplyMethod=immediate\""
        ]
      },
      "modify-db-cluster-snapshot-attribute": {
        "options": [
          "--db-cluster-snapshot-identifier",
          "--attribute-name",
          "--values-to-add",
          "--values-to-remove",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-db-cluster-snapshot-attribute --db-cluster-snapshot-identifier myclustersnapshot --attribute-name restore --values-to-add 123456789012"
        ]
      },
      "modify-db-instance": {
        "options": [
          "--db-instance-identifier",
          "--allocated-storage",
          "--db-instance-class",
          "--db-subnet-group-name",
          "--db-security-groups",
          "--vpc-security-group-ids",
          "--apply-immediately",
          "--master-user-password",
          "--db-parameter-group-name",
          "--backup-retention-period",
          "--preferred-backup-window",
          "--preferred-maintenance-window",
          "--multi-az",
          "--engine-version",
          "--allow-major-version-upgrade",
          "--auto-minor-version-upgrade",
          "--license-model",
          "--iops",
          "--option-group-name",
          "--new-db-instance-identifier",
          "--storage-type",
          "--tde-credential-arn",
          "--tde-credential-password",
          "--ca-certificate-identifier",
          "--domain",
          "--domain-fqdn",
          "--domain-ou",
          "--domain-auth-secret-arn",
          "--domain-dns-ips",
          "--copy-tags-to-snapshot",
          "--monitoring-interval",
          "--db-port-number",
          "--publicly-accessible",
          "--monitoring-role-arn",
          "--domain-iam-role-name",
          "--disable-domain",
          "--promotion-tier",
          "--enable-iam-database-authentication",
          "--database-insights-mode",
          "--enable-performance-insights",
          "--performance-insights-kms-key-id",
          "--performance-insights-retention-period",
          "--cloudwatch-logs-export-configuration",
          "--processor-features",
          "--use-default-processor-features",
          "--deletion-protection",
          "--max-allocated-storage",
          "--certificate-rotation-restart",
          "--replica-mode",
          "--enable-customer-owned-ip",
          "--aws-backup-recovery-point-arn",
          "--automation-mode",
          "--resume-full-automation-mode-minutes",
          "--network-type",
          "--storage-throughput",
          "--manage-master-user-password",
          "--rotate-master-user-password",
          "--master-user-secret-kms-key-id",
          "--engine",
          "--dedicated-log-volume",
          "--multi-tenant",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-db-instance --db-instance-identifier database-2 --option-group-name test-se-2017 --db-parameter-group-name test-sqlserver-se-2017 --apply-immediately",
          "aws rds modify-db-instance --db-instance-identifier dbName --vpc-security-group-ids sg-ID"
        ]
      },
      "modify-db-parameter-group": {
        "options": [
          "--db-parameter-group-name",
          "--parameters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-db-parameter-group --db-parameter-group-name test-sqlserver-se-2017 --parameters \"ParameterName='clr enabled',ParameterValue=1,ApplyMethod=immediate\""
        ]
      },
      "modify-db-proxy": {
        "options": [
          "--db-proxy-name",
          "--new-db-proxy-name",
          "--auth",
          "--require-tls",
          "--idle-client-timeout",
          "--debug-logging",
          "--role-arn",
          "--security-groups",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-db-proxy --db-proxy-name proxyExample --require-tls"
        ]
      },
      "modify-db-proxy-endpoint": {
        "options": [
          "--db-proxy-endpoint-name",
          "--new-db-proxy-endpoint-name",
          "--vpc-security-group-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-db-proxy-endpoint --db-proxy-endpoint-name proxyEndpoint --cli-read-timeout 65"
        ]
      },
      "modify-db-proxy-target-group": {
        "options": [
          "--target-group-name",
          "--db-proxy-name",
          "--connection-pool-config",
          "--new-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-db-proxy-target-group --target-group-name default --db-proxy-name proxyExample --connection-pool-config MaxConnectionsPercent=80,MaxIdleConnectionsPercent=10"
        ]
      },
      "modify-db-recommendation": {
        "options": [
          "--recommendation-id",
          "--locale",
          "--status",
          "--recommended-action-updates",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "modify-db-shard-group": {
        "options": [
          "--db-shard-group-identifier",
          "--max-acu",
          "--min-acu",
          "--compute-redundancy",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-db-shard-group --db-shard-group-identifier my-db-shard-group --max-acu 1000",
          "aws rds describe-db-shard-groups"
        ]
      },
      "modify-db-snapshot": {
        "options": [
          "--db-snapshot-identifier",
          "--engine-version",
          "--option-group-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-db-snapshot --db-snapshot-identifier db5-snapshot-upg-test --engine-version 11.7"
        ]
      },
      "modify-db-snapshot-attribute": {
        "options": [
          "--db-snapshot-identifier",
          "--attribute-name",
          "--values-to-add",
          "--values-to-remove",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-db-snapshot-attribute --db-snapshot-identifier mydbsnapshot --attribute-name restore --values-to-add {\"111122223333\",\"444455556666\"}",
          "aws rds modify-db-snapshot-attribute --db-snapshot-identifier mydbsnapshot --attribute-name restore --values-to-remove 444455556666"
        ]
      },
      "modify-db-subnet-group": {
        "options": [
          "--db-subnet-group-name",
          "--db-subnet-group-description",
          "--subnet-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-db-subnet-group --db-subnet-group-name mysubnetgroup --subnet-ids '[\"subnet-0a1dc4e1a6f123456\",\"subnet-070dd7ecb3aaaaaaa\",\"subnet-00f5b198bc0abcdef\",\"subnet-08e41f9e230222222\"]'"
        ]
      },
      "modify-event-subscription": {
        "options": [
          "--subscription-name",
          "--sns-topic-arn",
          "--source-type",
          "--event-categories",
          "--enabled",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-event-subscription --subscription-name my-instance-events --no-enabled"
        ]
      },
      "modify-global-cluster": {
        "options": [
          "--global-cluster-identifier",
          "--new-global-cluster-identifier",
          "--deletion-protection",
          "--engine-version",
          "--query",
          "--allow-major-version-upgrade",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds modify-global-cluster --global-cluster-identifier myglobalcluster --deletion-protection"
        ]
      },
      "modify-integration": {
        "options": [
          "--integration-identifier",
          "--integration-name",
          "--data-filter",
          "--description",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "modify-tenant-database": {
        "options": [
          "--db-instance-identifier",
          "--tenant-db-name",
          "--master-user-password",
          "--new-tenant-db-name",
          "--manage-master-user-password",
          "--rotate-master-user-password",
          "--master-user-secret-kms-key-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "promote-read-replica": {
        "options": [
          "--db-instance-identifier",
          "--backup-retention-period",
          "--preferred-backup-window",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds promote-read-replica --db-instance-identifier test-instance-repl"
        ]
      },
      "promote-read-replica-db-cluster": {
        "options": [
          "--db-cluster-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds promote-read-replica-db-cluster --db-cluster-identifier mydbcluster-1"
        ]
      },
      "purchase-reserved-db-instances-offering": {
        "options": [
          "--reserved-db-instances-offering-id",
          "--reserved-db-instance-id",
          "--db-instance-count",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "reboot-db-cluster": {
        "options": [
          "--db-cluster-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "reboot-db-instance": {
        "options": [
          "--db-instance-identifier",
          "--force-failover",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds reboot-db-instance --db-instance-identifier test-mysql-instance"
        ]
      },
      "reboot-db-shard-group": {
        "options": [
          "--db-shard-group-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds reboot-db-shard-group --db-shard-group-identifier my-db-shard-group",
          "aws rds describe-db-shard-groups"
        ]
      },
      "register-db-proxy-targets": {
        "options": [
          "--db-proxy-name",
          "--target-group-name",
          "--db-instance-identifiers",
          "--db-cluster-identifiers",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds register-db-proxy-targets --db-proxy-name proxyExample --db-cluster-identifiers database-5"
        ]
      },
      "remove-from-global-cluster": {
        "options": [
          "--global-cluster-identifier",
          "--db-cluster-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds remove-from-global-cluster --region us-west-2 --global-cluster-identifier myglobalcluster --db-cluster-identifier arn:aws:rds:us-west-2:123456789012:cluster:DB-1"
        ]
      },
      "remove-option-from-option-group": {
        "options": [
          "--option-group-name",
          "--apply-immediately",
          "--options",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds remove-option-from-option-group --option-group-name myoptiongroup --options OEM --apply-immediately"
        ]
      },
      "remove-role-from-db-cluster": {
        "options": [
          "--db-cluster-identifier",
          "--role-arn",
          "--feature-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds remove-role-from-db-cluster --db-cluster-identifier mydbcluster --role-arn arn:aws:iam::123456789012:role/RDSLoadFromS3"
        ]
      },
      "remove-role-from-db-instance": {
        "options": [
          "--db-instance-identifier",
          "--role-arn",
          "--feature-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds remove-role-from-db-instance --db-instance-identifier test-instance --feature-name S3_INTEGRATION --role-arn arn:aws:iam::111122223333:role/rds-s3-integration-role"
        ]
      },
      "remove-source-identifier-from-subscription": {
        "options": [
          "--subscription-name",
          "--source-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds remove-source-identifier-from-subscription --subscription-name my-instance-events --source-identifier test-instance-repl"
        ]
      },
      "remove-tags-from-resource": {
        "options": [
          "--resource-name",
          "--tag-keys",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds remove-tags-from-resource --resource-name arn:aws:rds:us-east-1:123456789012:db:mydbinstance --tag-keys Name Environment"
        ]
      },
      "reset-db-cluster-parameter-group": {
        "options": [
          "--db-cluster-parameter-group-name",
          "--reset-all-parameters",
          "--parameters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds reset-db-cluster-parameter-group --db-cluster-parameter-group-name mydbclpg --reset-all-parameters",
          "aws rds reset-db-cluster-parameter-group --db-cluster-parameter-group-name mydbclpgy --parameters \"ParameterName=max_connections,ApplyMethod=immediate\""
        ]
      },
      "reset-db-parameter-group": {
        "options": [
          "--db-parameter-group-name",
          "--reset-all-parameters",
          "--parameters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds reset-db-parameter-group --db-parameter-group-name mypg --reset-all-parameters",
          "aws rds reset-db-parameter-group --db-parameter-group-name mypg --parameters \"ParameterName=max_connections,ApplyMethod=immediate\""
        ]
      },
      "restore-db-cluster-from-s3": {
        "options": [
          "--availability-zones",
          "--backup-retention-period",
          "--character-set-name",
          "--database-name",
          "--db-cluster-identifier",
          "--db-cluster-parameter-group-name",
          "--vpc-security-group-ids",
          "--db-subnet-group-name",
          "--engine",
          "--engine-version",
          "--query",
          "--port",
          "--master-username",
          "--master-user-password",
          "--option-group-name",
          "--preferred-backup-window",
          "--preferred-maintenance-window",
          "--tags",
          "--storage-encrypted",
          "--kms-key-id",
          "--enable-iam-database-authentication",
          "--source-engine",
          "--source-engine-version",
          "--s3-bucket-name",
          "--s3-prefix",
          "--s3-ingestion-role-arn",
          "--backtrack-window",
          "--enable-cloudwatch-logs-exports",
          "--deletion-protection",
          "--copy-tags-to-snapshot",
          "--domain",
          "--domain-iam-role-name",
          "--serverless-v2-scaling-configuration",
          "--network-type",
          "--manage-master-user-password",
          "--master-user-secret-kms-key-id",
          "--storage-type",
          "--engine-lifecycle-support",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds restore-db-cluster-from-s3 --db-cluster-identifier cluster-s3-restore --engine aurora-mysql --master-username admin --master-user-password mypassword --s3-bucket-name amzn-s3-demo-bucket --s3-prefix test-backup --s3-ingestion-role-arn arn:aws:iam::123456789012:role/service-role/TestBackup --source-engine mysql --source-engine-version 5.7.28"
        ]
      },
      "restore-db-cluster-from-snapshot": {
        "options": [
          "--availability-zones",
          "--db-cluster-identifier",
          "--snapshot-identifier",
          "--engine",
          "--engine-version",
          "--query",
          "--port",
          "--db-subnet-group-name",
          "--database-name",
          "--option-group-name",
          "--vpc-security-group-ids",
          "--tags",
          "--kms-key-id",
          "--enable-iam-database-authentication",
          "--backtrack-window",
          "--enable-cloudwatch-logs-exports",
          "--engine-mode",
          "--scaling-configuration",
          "--db-cluster-parameter-group-name",
          "--deletion-protection",
          "--copy-tags-to-snapshot",
          "--domain",
          "--domain-iam-role-name",
          "--db-cluster-instance-class",
          "--storage-type",
          "--iops",
          "--publicly-accessible",
          "--serverless-v2-scaling-configuration",
          "--network-type",
          "--rds-custom-cluster-configuration",
          "--monitoring-interval",
          "--monitoring-role-arn",
          "--enable-performance-insights",
          "--performance-insights-kms-key-id",
          "--performance-insights-retention-period",
          "--engine-lifecycle-support",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds restore-db-cluster-from-snapshot --db-cluster-identifier newdbcluster --snapshot-identifier test-instance-snapshot --engine aurora-postgresql --engine-version 10.7"
        ]
      },
      "restore-db-cluster-to-point-in-time": {
        "options": [
          "--db-cluster-identifier",
          "--restore-type",
          "--source-db-cluster-identifier",
          "--restore-to-time",
          "--use-latest-restorable-time",
          "--port",
          "--db-subnet-group-name",
          "--option-group-name",
          "--vpc-security-group-ids",
          "--tags",
          "--kms-key-id",
          "--enable-iam-database-authentication",
          "--backtrack-window",
          "--enable-cloudwatch-logs-exports",
          "--db-cluster-parameter-group-name",
          "--deletion-protection",
          "--copy-tags-to-snapshot",
          "--domain",
          "--domain-iam-role-name",
          "--scaling-configuration",
          "--engine-mode",
          "--db-cluster-instance-class",
          "--storage-type",
          "--publicly-accessible",
          "--iops",
          "--serverless-v2-scaling-configuration",
          "--network-type",
          "--source-db-cluster-resource-id",
          "--rds-custom-cluster-configuration",
          "--monitoring-interval",
          "--monitoring-role-arn",
          "--enable-performance-insights",
          "--performance-insights-kms-key-id",
          "--performance-insights-retention-period",
          "--engine-lifecycle-support",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds restore-db-cluster-to-point-in-time --source-db-cluster-identifier database-4 --db-cluster-identifier sample-cluster-clone --restore-type copy-on-write --use-latest-restorable-time"
        ]
      },
      "restore-db-instance-from-db-snapshot": {
        "options": [
          "--db-instance-identifier",
          "--db-snapshot-identifier",
          "--db-instance-class",
          "--port",
          "--availability-zone",
          "--db-subnet-group-name",
          "--multi-az",
          "--publicly-accessible",
          "--auto-minor-version-upgrade",
          "--license-model",
          "--db-name",
          "--engine",
          "--iops",
          "--option-group-name",
          "--tags",
          "--storage-type",
          "--tde-credential-arn",
          "--tde-credential-password",
          "--vpc-security-group-ids",
          "--domain",
          "--domain-fqdn",
          "--domain-ou",
          "--domain-auth-secret-arn",
          "--domain-dns-ips",
          "--copy-tags-to-snapshot",
          "--domain-iam-role-name",
          "--enable-iam-database-authentication",
          "--enable-cloudwatch-logs-exports",
          "--processor-features",
          "--use-default-processor-features",
          "--db-parameter-group-name",
          "--deletion-protection",
          "--enable-customer-owned-ip",
          "--custom-iam-instance-profile",
          "--backup-target",
          "--network-type",
          "--storage-throughput",
          "--db-cluster-snapshot-identifier",
          "--allocated-storage",
          "--dedicated-log-volume",
          "--ca-certificate-identifier",
          "--engine-lifecycle-support",
          "--manage-master-user-password",
          "--master-user-secret-kms-key-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds restore-db-instance-from-db-snapshot --db-instance-identifier db7-new-instance --db-snapshot-identifier db7-test-snapshot --db-instance-class db.t3.small"
        ]
      },
      "restore-db-instance-from-s3": {
        "options": [
          "--db-name",
          "--db-instance-identifier",
          "--allocated-storage",
          "--db-instance-class",
          "--engine",
          "--master-username",
          "--master-user-password",
          "--db-security-groups",
          "--vpc-security-group-ids",
          "--availability-zone",
          "--db-subnet-group-name",
          "--preferred-maintenance-window",
          "--db-parameter-group-name",
          "--backup-retention-period",
          "--preferred-backup-window",
          "--port",
          "--multi-az",
          "--engine-version",
          "--auto-minor-version-upgrade",
          "--license-model",
          "--iops",
          "--option-group-name",
          "--publicly-accessible",
          "--tags",
          "--storage-type",
          "--storage-encrypted",
          "--kms-key-id",
          "--copy-tags-to-snapshot",
          "--monitoring-interval",
          "--monitoring-role-arn",
          "--enable-iam-database-authentication",
          "--source-engine",
          "--source-engine-version",
          "--s3-bucket-name",
          "--s3-prefix",
          "--s3-ingestion-role-arn",
          "--database-insights-mode",
          "--enable-performance-insights",
          "--performance-insights-kms-key-id",
          "--performance-insights-retention-period",
          "--enable-cloudwatch-logs-exports",
          "--processor-features",
          "--use-default-processor-features",
          "--deletion-protection",
          "--max-allocated-storage",
          "--network-type",
          "--storage-throughput",
          "--manage-master-user-password",
          "--master-user-secret-kms-key-id",
          "--dedicated-log-volume",
          "--ca-certificate-identifier",
          "--engine-lifecycle-support",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds restore-db-instance-from-s3 --db-instance-identifier restored-test-instance --allocated-storage 250 --db-instance-class db.m4.large --engine mysql --master-username master --master-user-password secret99 --s3-bucket-name my-backups --s3-ingestion-role-arn arn:aws:iam::123456789012:role/my-role --source-engine mysql --source-engine-version 5.6.27"
        ]
      },
      "restore-db-instance-to-point-in-time": {
        "options": [
          "--source-db-instance-identifier",
          "--target-db-instance-identifier",
          "--restore-time",
          "--use-latest-restorable-time",
          "--db-instance-class",
          "--port",
          "--availability-zone",
          "--db-subnet-group-name",
          "--multi-az",
          "--publicly-accessible",
          "--auto-minor-version-upgrade",
          "--license-model",
          "--db-name",
          "--engine",
          "--iops",
          "--option-group-name",
          "--copy-tags-to-snapshot",
          "--tags",
          "--storage-type",
          "--tde-credential-arn",
          "--tde-credential-password",
          "--vpc-security-group-ids",
          "--domain",
          "--domain-iam-role-name",
          "--domain-fqdn",
          "--domain-ou",
          "--domain-auth-secret-arn",
          "--domain-dns-ips",
          "--enable-iam-database-authentication",
          "--enable-cloudwatch-logs-exports",
          "--processor-features",
          "--use-default-processor-features",
          "--db-parameter-group-name",
          "--deletion-protection",
          "--source-dbi-resource-id",
          "--max-allocated-storage",
          "--source-db-instance-automated-backups-arn",
          "--enable-customer-owned-ip",
          "--custom-iam-instance-profile",
          "--backup-target",
          "--network-type",
          "--storage-throughput",
          "--allocated-storage",
          "--dedicated-log-volume",
          "--ca-certificate-identifier",
          "--engine-lifecycle-support",
          "--manage-master-user-password",
          "--master-user-secret-kms-key-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds restore-db-instance-to-point-in-time --source-db-instance-identifier test-instance --target-db-instance restored-test-instance --restore-time 2018-07-30T23:45:00.000Z",
          "aws rds restore-db-instance-to-point-in-time --source-db-instance-automated-backups-arn \"arn:aws:rds:us-west-2:123456789012:auto-backup:ab-jkib2gfq5rv7replzadausbrktni2bn4example\" --target-db-instance-identifier myorclinstance-from-replicated-backup --restore-time 2020-12-08T18:45:00.000Z"
        ]
      },
      "revoke-db-security-group-ingress": {
        "options": [
          "--db-security-group-name",
          "--cidrip",
          "--ec2-security-group-name",
          "--ec2-security-group-id",
          "--ec2-security-group-owner-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "start-activity-stream": {
        "options": [
          "--resource-arn",
          "--mode",
          "--kms-key-id",
          "--apply-immediately",
          "--engine-native-audit-fields-included",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds start-activity-stream --region us-east-1 --mode async --kms-key-id arn:aws:kms:us-east-1:1234567890123:key/a12c345d-6ef7-890g-h123-456i789jk0l1 --resource-arn arn:aws:rds:us-east-1:1234567890123:cluster:my-pg-cluster --apply-immediately"
        ]
      },
      "start-db-cluster": {
        "options": [
          "--db-cluster-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds start-db-cluster --db-cluster-identifier mydbcluster"
        ]
      },
      "start-db-instance": {
        "options": [
          "--db-instance-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds start-db-instance --db-instance-identifier test-instance"
        ]
      },
      "start-db-instance-automated-backups-replication": {
        "options": [
          "--source-db-instance-arn",
          "--backup-retention-period",
          "--kms-key-id",
          "--pre-signed-url",
          "--source-region",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds start-db-instance-automated-backups-replication --region us-west-2 --source-db-instance-arn \"arn:aws:rds:us-east-1:123456789012:db:new-orcl-db\" --backup-retention-period 14"
        ]
      },
      "start-export-task": {
        "options": [
          "--export-task-identifier",
          "--source-arn",
          "--s3-bucket-name",
          "--iam-role-arn",
          "--kms-key-id",
          "--s3-prefix",
          "--export-only",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds start-export-task --export-task-identifier my-s3-export --source-arn arn:aws:rds:us-west-2:123456789012:snapshot:db5-snapshot-test --s3-bucket-name amzn-s3-demo-bucket --iam-role-arn arn:aws:iam::123456789012:role/service-role/ExportRole --kms-key-id arn:aws:kms:us-west-2:123456789012:key/abcd0000-7fca-4128-82f2-aabbccddeeff"
        ]
      },
      "stop-activity-stream": {
        "options": [
          "--resource-arn",
          "--apply-immediately",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds stop-activity-stream --region us-east-1 --resource-arn arn:aws:rds:us-east-1:1234567890123:cluster:my-pg-cluster --apply-immediately"
        ]
      },
      "stop-db-cluster": {
        "options": [
          "--db-cluster-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds stop-db-cluster --db-cluster-identifier mydbcluster"
        ]
      },
      "stop-db-instance": {
        "options": [
          "--db-instance-identifier",
          "--db-snapshot-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds stop-db-instance --db-instance-identifier test-instance"
        ]
      },
      "stop-db-instance-automated-backups-replication": {
        "options": [
          "--source-db-instance-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds stop-db-instance-automated-backups-replication --region us-west-2 --source-db-instance-arn \"arn:aws:rds:us-east-1:123456789012:db:new-orcl-db\""
        ]
      },
      "switchover-blue-green-deployment": {
        "options": [
          "--blue-green-deployment-identifier",
          "--switchover-timeout",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws rds switchover-blue-green-deployment --blue-green-deployment-identifier bgd-wi89nwzglccsfake --switchover-timeout 300",
          "aws rds switchover-blue-green-deployment --blue-green-deployment-identifier bgd-wi89nwzglccsfake --switchover-timeout 300"
        ]
      },
      "switchover-global-cluster": {
        "options": [
          "--global-cluster-identifier",
          "--target-db-cluster-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "switchover-read-replica": {
        "options": [
          "--db-instance-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "wait": {
        "options": [],
        "examples": []
      }
    }
  }
};
