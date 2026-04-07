window.awsCliDataChunk = {
  "dynamodb": {
    "label": "Dynamodb",
    "actions": {
      "batch-execute-statement": {
        "options": [
          "--statements",
          "--return-consumed-capacity",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "batch-get-item": {
        "options": [
          "--request-items",
          "--return-consumed-capacity",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb batch-get-item --request-items file://request-items.json --return-consumed-capacity TOTAL"
        ]
      },
      "batch-write-item": {
        "options": [
          "--request-items",
          "--return-consumed-capacity",
          "--return-item-collection-metrics",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb batch-write-item --request-items file://request-items.json --return-consumed-capacity INDEXES --return-item-collection-metrics SIZE"
        ]
      },
      "create-backup": {
        "options": [
          "--table-name",
          "--backup-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb create-backup --table-name MusicCollection --backup-name MusicCollectionBackup"
        ]
      },
      "create-global-table": {
        "options": [
          "--global-table-name",
          "--replication-group",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb create-global-table --global-table-name MusicCollection --replication-group RegionName=us-east-2 RegionName=us-east-1 --region us-east-2"
        ]
      },
      "create-table": {
        "options": [
          "--attribute-definitions",
          "--table-name",
          "--key-schema",
          "--local-secondary-indexes",
          "--global-secondary-indexes",
          "--billing-mode",
          "--provisioned-throughput",
          "--stream-specification",
          "--sse-specification",
          "--tags",
          "--table-class",
          "--deletion-protection-enabled",
          "--warm-throughput",
          "--resource-policy",
          "--on-demand-throughput",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb create-table --table-name MusicCollection --attribute-definitions AttributeName=Artist,AttributeType=S AttributeName=SongTitle,AttributeType=S --key-schema AttributeName=Artist,KeyType=HASH AttributeName=SongTitle,KeyType=RANGE --provisioned-throughput ReadCapacityUnits=5,WriteCapacityUnits=5 --tags Key=Owner,Value=blueTeam",
          "aws dynamodb create-table --table-name MusicCollection --attribute-definitions AttributeName=Artist,AttributeType=S AttributeName=SongTitle,AttributeType=S --key-schema AttributeName=Artist,KeyType=HASH AttributeName=SongTitle,KeyType=RANGE --billing-mode PAY_PER_REQUEST",
          "aws dynamodb create-table --table-name MusicCollection --attribute-definitions AttributeName=Artist,AttributeType=S AttributeName=SongTitle,AttributeType=S --key-schema AttributeName=Artist,KeyType=HASH AttributeName=SongTitle,KeyType=RANGE --provisioned-throughput ReadCapacityUnits=5,WriteCapacityUnits=5 --sse-specification Enabled=true,SSEType=KMS,KMSMasterKeyId=abcd1234-abcd-1234-a123-ab1234a1b234",
          "aws dynamodb create-table --table-name MusicCollection --attribute-definitions AttributeName=Artist,AttributeType=S AttributeName=SongTitle,AttributeType=S AttributeName=AlbumTitle,AttributeType=S --key-schema AttributeName=Artist,KeyType=HASH AttributeName=SongTitle,KeyType=RANGE --provisioned-throughput ReadCapacityUnits=10,WriteCapacityUnits=5 --local-secondary-indexes",
          "aws dynamodb create-table --table-name GameScores --attribute-definitions AttributeName=UserId,AttributeType=S AttributeName=GameTitle,AttributeType=S AttributeName=TopScore,AttributeType=N --key-schema AttributeName=UserId,KeyType=HASH"
        ]
      },
      "delete-backup": {
        "options": [
          "--backup-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb delete-backup --backup-arn arn:aws:dynamodb:us-west-2:123456789012:table/MusicCollection/backup/01576616366715-b4e58d3a"
        ]
      },
      "delete-item": {
        "options": [
          "--table-name",
          "--key",
          "--expected",
          "--conditional-operator",
          "--return-values",
          "--return-consumed-capacity",
          "--return-item-collection-metrics",
          "--condition-expression",
          "--expression-attribute-names",
          "--expression-attribute-values",
          "--return-values-on-condition-check-failure",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb delete-item --table-name MusicCollection --key file://key.json --return-values ALL_OLD --return-consumed-capacity TOTAL --return-item-collection-metrics SIZE",
          "aws dynamodb delete-item --table-name ProductCatalog --key '{\"Id\":{\"N\":\"456\"}}' --condition-expression \"(ProductCategory IN (:cat1, :cat2)) and (#P between :lo and :hi)\" --expression-attribute-names file://names.json --expression-attribute-values file://values.json --return-values ALL_OLD"
        ]
      },
      "delete-resource-policy": {
        "options": [
          "--resource-arn",
          "--expected-revision-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-table": {
        "options": [
          "--table-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb delete-table --table-name MusicCollection"
        ]
      },
      "describe-backup": {
        "options": [
          "--backup-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb describe-backup --backup-arn arn:aws:dynamodb:us-west-2:123456789012:table/MusicCollection/backup/01576616366715-b4e58d3a"
        ]
      },
      "describe-continuous-backups": {
        "options": [
          "--table-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb describe-continuous-backups --table-name MusicCollection"
        ]
      },
      "describe-contributor-insights": {
        "options": [
          "--table-name",
          "--index-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb describe-contributor-insights --table-name MusicCollection --index-name AlbumTitle-index"
        ]
      },
      "describe-endpoints": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb describe-endpoints"
        ]
      },
      "describe-export": {
        "options": [
          "--export-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-global-table": {
        "options": [
          "--global-table-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb describe-global-table --global-table-name MusicCollection"
        ]
      },
      "describe-global-table-settings": {
        "options": [
          "--global-table-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb describe-global-table-settings --global-table-name MusicCollection"
        ]
      },
      "describe-import": {
        "options": [
          "--import-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-kinesis-streaming-destination": {
        "options": [
          "--table-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-limits": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb describe-limits"
        ]
      },
      "describe-table": {
        "options": [
          "--table-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb describe-table --table-name MusicCollection"
        ]
      },
      "describe-table-replica-auto-scaling": {
        "options": [
          "--table-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb describe-table-replica-auto-scaling --table-name MusicCollection"
        ]
      },
      "describe-time-to-live": {
        "options": [
          "--table-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb describe-time-to-live --table-name MusicCollection"
        ]
      },
      "disable-kinesis-streaming-destination": {
        "options": [
          "--table-name",
          "--stream-arn",
          "--enable-kinesis-streaming-configuration",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "enable-kinesis-streaming-destination": {
        "options": [
          "--table-name",
          "--stream-arn",
          "--enable-kinesis-streaming-configuration",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "execute-statement": {
        "options": [
          "--statement",
          "--parameters",
          "--consistent-read",
          "--next-token",
          "--return-consumed-capacity",
          "--limit",
          "--return-values-on-condition-check-failure",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "execute-transaction": {
        "options": [
          "--transact-statements",
          "--client-request-token",
          "--return-consumed-capacity",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "export-table-to-point-in-time": {
        "options": [
          "--table-arn",
          "--export-time",
          "--client-token",
          "--s3-bucket",
          "--s3-bucket-owner",
          "--s3-prefix",
          "--s3-sse-algorithm",
          "--s3-sse-kms-key-id",
          "--export-format",
          "--export-type",
          "--incremental-export-specification",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-item": {
        "options": [
          "--table-name",
          "--key",
          "--attributes-to-get",
          "--consistent-read",
          "--return-consumed-capacity",
          "--projection-expression",
          "--expression-attribute-names",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb get-item --table-name MusicCollection --key file://key.json --return-consumed-capacity TOTAL",
          "aws dynamodb get-item --table-name MusicCollection --key file://key.json --consistent-read --return-consumed-capacity TOTAL",
          "aws dynamodb get-item --table-name ProductCatalog --key '{\"Id\": {\"N\": \"102\"}}' --projection-expression \"#T, #C, #P\" --expression-attribute-names file://names.json"
        ]
      },
      "get-resource-policy": {
        "options": [
          "--resource-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "help": {
        "options": [],
        "examples": []
      },
      "import-table": {
        "options": [
          "--client-token",
          "--s3-bucket-source",
          "--input-format",
          "--input-format-options",
          "--input-compression-type",
          "--table-creation-parameters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-backups": {
        "options": [
          "--table-name",
          "--time-range-lower-bound",
          "--time-range-upper-bound",
          "--backup-type",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb list-backups",
          "aws dynamodb list-backups --table-name MusicCollection --time-range-lower-bound 1577836800 --time-range-upper-bound 1583020800 --backup-type USER",
          "aws dynamodb list-backups --page-size 1",
          "aws dynamodb list-backups --max-items 1",
          "aws dynamodb list-backups --starting-token abCDeFGhiJKlmnOPqrSTuvwxYZ1aBCdEFghijK7LM51nOpqRSTuv3WxY3ZabC5dEFGhI2Jk3LmnoPQ6RST9"
        ]
      },
      "list-contributor-insights": {
        "options": [
          "--table-name",
          "--next-token",
          "--max-results",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb list-contributor-insights",
          "aws dynamodb list-contributor-insights --max-results 4",
          "aws dynamodb list-contributor-insights --max-results 4 --next-token abCDeFGhiJKlmnOPqrSTuvwxYZ1aBCdEFghijK7LM51nOpqRSTuv3WxY3ZabC5dEFGhI2Jk3LmnoPQ6RST9"
        ]
      },
      "list-exports": {
        "options": [
          "--table-arn",
          "--max-results",
          "--next-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-global-tables": {
        "options": [
          "--exclusive-start-global-table-name",
          "--limit",
          "--region-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb list-global-tables"
        ]
      },
      "list-imports": {
        "options": [
          "--table-arn",
          "--page-size",
          "--next-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-tables": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb list-tables",
          "aws dynamodb list-tables --page-size 1",
          "aws dynamodb list-tables --max-items 2",
          "aws dynamodb list-tables --starting-token abCDeFGhiJKlmnOPqrSTuvwxYZ1aBCdEFghijK7LM51nOpqRSTuv3WxY3ZabC5dEFGhI2Jk3LmnoPQ6RST9"
        ]
      },
      "list-tags-of-resource": {
        "options": [
          "--resource-arn",
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb list-tags-of-resource --resource-arn arn:aws:dynamodb:us-west-2:123456789012:table/MusicCollection",
          "aws dynamodb list-tags-of-resource --resource-arn arn:aws:dynamodb:us-west-2:123456789012:table/MusicCollection --max-items 1",
          "aws dynamodb list-tags-of-resource --resource-arn arn:aws:dynamodb:us-west-2:123456789012:table/MusicCollection --starting-token abCDeFGhiJKlmnOPqrSTuvwxYZ1aBCdEFghijK7LM51nOpqRSTuv3WxY3ZabC5dEFGhI2Jk3LmnoPQ6RST9"
        ]
      },
      "put-item": {
        "options": [
          "--table-name",
          "--item",
          "--expected",
          "--return-values",
          "--return-consumed-capacity",
          "--return-item-collection-metrics",
          "--conditional-operator",
          "--condition-expression",
          "--expression-attribute-names",
          "--expression-attribute-values",
          "--return-values-on-condition-check-failure",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb put-item --table-name MusicCollection --item file://item.json --return-consumed-capacity TOTAL --return-item-collection-metrics SIZE",
          "aws dynamodb put-item --table-name MusicCollection --item file://item.json --condition-expression \"#A = :A\" --expression-attribute-names file://names.json --expression-attribute-values file://values.json --return-values ALL_OLD"
        ]
      },
      "put-resource-policy": {
        "options": [
          "--resource-arn",
          "--policy",
          "--expected-revision-id",
          "--confirm-remove-self-resource-access",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "query": {
        "options": [
          "--table-name",
          "--index-name",
          "--select",
          "--attributes-to-get",
          "--consistent-read",
          "--key-conditions",
          "--query-filter",
          "--conditional-operator",
          "--scan-index-forward",
          "--return-consumed-capacity",
          "--projection-expression",
          "--filter-expression",
          "--key-condition-expression",
          "--expression-attribute-names",
          "--expression-attribute-values",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb query --table-name MusicCollection --projection-expression \"SongTitle\" --key-condition-expression \"Artist = :v1\" --expression-attribute-values file://expression-attributes.json --return-consumed-capacity TOTAL",
          "aws dynamodb query --table-name MusicCollection --projection-expression \"SongTitle\" --key-condition-expression \"Artist = :v1\" --expression-attribute-values file://expression-attributes.json --consistent-read --no-scan-index-forward --return-consumed-capacity TOTAL",
          "aws dynamodb query --table-name MusicCollection --key-condition-expression \"#n1 = :v1\" --filter-expression \"NOT (#n2 IN (:v2, :v3))\" --expression-attribute-names file://names.json --expression-attribute-values file://values.json --return-consumed-capacity TOTAL",
          "aws dynamodb query --table-name MusicCollection --select COUNT --key-condition-expression \"Artist = :v1\" --expression-attribute-values file://expression-attributes.json",
          "aws dynamodb query --table-name MusicCollection --index-name AlbumTitleIndex --key-condition-expression \"Artist = :v1\" --expression-attribute-values file://expression-attributes.json --select ALL_PROJECTED_ATTRIBUTES --return-consumed-capacity INDEXES"
        ]
      },
      "restore-table-from-backup": {
        "options": [
          "--target-table-name",
          "--backup-arn",
          "--billing-mode-override",
          "--global-secondary-index-override",
          "--local-secondary-index-override",
          "--provisioned-throughput-override",
          "--on-demand-throughput-override",
          "--sse-specification-override",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb restore-table-from-backup --target-table-name MusicCollection --backup-arnarn:aws:dynamodb:us-west-2:123456789012:table/MusicCollection/backup/01576616366715-b4e58d3a"
        ]
      },
      "restore-table-to-point-in-time": {
        "options": [
          "--source-table-arn",
          "--source-table-name",
          "--target-table-name",
          "--use-latest-restorable-time",
          "--restore-date-time",
          "--billing-mode-override",
          "--global-secondary-index-override",
          "--local-secondary-index-override",
          "--provisioned-throughput-override",
          "--on-demand-throughput-override",
          "--sse-specification-override",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb restore-table-to-point-in-time --source-table-name MusicCollection --target-table-name MusicCollectionRestore --restore-date-time 1576622404.0"
        ]
      },
      "scan": {
        "options": [
          "--table-name",
          "--index-name",
          "--attributes-to-get",
          "--select",
          "--scan-filter",
          "--conditional-operator",
          "--return-consumed-capacity",
          "--total-segments",
          "--segment",
          "--projection-expression",
          "--filter-expression",
          "--expression-attribute-names",
          "--expression-attribute-values",
          "--consistent-read",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb scan --table-name MusicCollection --filter-expression \"Artist = :a\" --projection-expression \"#ST, #AT\" --expression-attribute-names file://expression-attribute-names.json --expression-attribute-values file://expression-attribute-values.json"
        ]
      },
      "tag-resource": {
        "options": [
          "--resource-arn",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb tag-resource --resource-arn arn:aws:dynamodb:us-west-2:123456789012:table/MusicCollection --tags Key=Owner,Value=blueTeam"
        ]
      },
      "transact-get-items": {
        "options": [
          "--transact-items",
          "--return-consumed-capacity",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb transact-get-items --transact-items file://transact-items.json --return-consumed-capacity TOTAL"
        ]
      },
      "transact-write-items": {
        "options": [
          "--transact-items",
          "--return-consumed-capacity",
          "--return-item-collection-metrics",
          "--client-request-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb transact-write-items --transact-items file://transact-items.json --return-consumed-capacity TOTAL --return-item-collection-metrics SIZE",
          "aws dynamodb transact-write-items --transact-items file://transact-items.json --client-request-token abc123"
        ]
      },
      "untag-resource": {
        "options": [
          "--resource-arn",
          "--tag-keys",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb untag-resource --resource-arn arn:aws:dynamodb:us-west-2:123456789012:table/MusicCollection --tag-keys Owner"
        ]
      },
      "update-continuous-backups": {
        "options": [
          "--table-name",
          "--point-in-time-recovery-specification",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb update-continuous-backups --table-name MusicCollection --point-in-time-recovery-specification PointInTimeRecoveryEnabled=true"
        ]
      },
      "update-contributor-insights": {
        "options": [
          "--table-name",
          "--index-name",
          "--contributor-insights-action",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb update-contributor-insights --table-name MusicCollection --index-name AlbumTitle-index --contributor-insights-action ENABLE"
        ]
      },
      "update-global-table": {
        "options": [
          "--global-table-name",
          "--replica-updates",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb update-global-table --global-table-name MusicCollection --replica-updates Create={RegionName=eu-west-1}"
        ]
      },
      "update-global-table-settings": {
        "options": [
          "--global-table-name",
          "--global-table-billing-mode",
          "--global-table-provisioned-write-capacity-units",
          "--global-table-provisioned-write-capacity-auto-scaling-settings-",
          "--global-table-global-secondary-index-settings-update",
          "--replica-settings-update",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb update-global-table-settings --global-table-name MusicCollection --global-table-provisioned-write-capacity-units 15"
        ]
      },
      "update-item": {
        "options": [
          "--table-name",
          "--key",
          "--attribute-updates",
          "--expected",
          "--conditional-operator",
          "--return-values",
          "--return-consumed-capacity",
          "--return-item-collection-metrics",
          "--update-expression",
          "--condition-expression",
          "--expression-attribute-names",
          "--expression-attribute-values",
          "--return-values-on-condition-check-failure",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb update-item --table-name MusicCollection --key file://key.json --update-expression \"SET #Y = :y, #AT = :t\" --expression-attribute-names file://expression-attribute-names.json --expression-attribute-values file://expression-attribute-values.json --return-values ALL_NEW --return-consumed-capacity TOTAL --return-item-collection-metrics SIZE",
          "aws dynamodb update-item --table-name MusicCollection --key file://key.json --update-expression \"SET #Y = :y, #AT = :t\" --expression-attribute-names file://expression-attribute-names.json --expression-attribute-values file://expression-attribute-values.json --condition-expression \"attribute_not_exists(#Y)\""
        ]
      },
      "update-kinesis-streaming-destination": {
        "options": [
          "--table-name",
          "--stream-arn",
          "--update-kinesis-streaming-configuration",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-table": {
        "options": [
          "--attribute-definitions",
          "--table-name",
          "--billing-mode",
          "--provisioned-throughput",
          "--global-secondary-index-updates",
          "--stream-specification",
          "--sse-specification",
          "--replica-updates",
          "--table-class",
          "--deletion-protection-enabled",
          "--multi-region-consistency",
          "--on-demand-throughput",
          "--warm-throughput",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb update-table --table-name MusicCollection --billing-mode PROVISIONED --provisioned-throughput ReadCapacityUnits=15,WriteCapacityUnits=10",
          "aws dynamodb update-table --table-name MusicCollection --attribute-definitions AttributeName=AlbumTitle,AttributeType=S --global-secondary-index-updates file://gsi-updates.json",
          "aws dynamodb update-table --table-name MusicCollection --stream-specification StreamEnabled=true,StreamViewType=NEW_IMAGE",
          "aws dynamodb update-table --table-name MusicCollection --sse-specification Enabled=true,SSEType=KMS"
        ]
      },
      "update-table-replica-auto-scaling": {
        "options": [
          "--global-secondary-index-updates",
          "--table-name",
          "--provisioned-write-capacity-auto-scaling-update",
          "--replica-updates",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb update-table-replica-auto-scaling --table-name MusicCollection --provisioned-write-capacity-auto-scaling-update file://auto-scaling-policy.json"
        ]
      },
      "update-time-to-live": {
        "options": [
          "--table-name",
          "--time-to-live-specification",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws dynamodb update-time-to-live --table-name MusicCollection --time-to-live-specification Enabled=true,AttributeName=ttl"
        ]
      },
      "wait": {
        "options": [],
        "examples": []
      },
      "wizard": {
        "options": [],
        "examples": []
      }
    }
  }
};
