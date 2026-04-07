window.awsCliDataChunk = {
  "cloudformation": {
    "label": "Cloudformation",
    "actions": {
      "activate-organizations-access": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "activate-type": {
        "options": [
          "--type",
          "--public-type-arn",
          "--publisher-id",
          "--type-name",
          "--type-name-alias",
          "--auto-update",
          "--logging-config",
          "--execution-role-arn",
          "--version-bump",
          "--major-version",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation activate-type --region us-west-2 --type RESOURCE --type-name Example::Test::1234567890abcdef0 --type-name-alias Example::Test::Alias"
        ]
      },
      "batch-describe-type-configurations": {
        "options": [
          "--type-configuration-identifiers",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation batch-describe-type-configurations --region us-west-2 --type-configuration-identifiers TypeArn=\"arn:aws:cloudformation:us-west-2:123456789012:type/resource/Example-Test-Type,TypeConfigurationAlias=MyConfiguration\""
        ]
      },
      "cancel-update-stack": {
        "options": [
          "--stack-name",
          "--client-request-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation cancel-update-stack --stack-name myteststack"
        ]
      },
      "continue-update-rollback": {
        "options": [
          "--stack-name",
          "--role-arn",
          "--resources-to-skip",
          "--client-request-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation continue-update-rollback --stack-name my-stack"
        ]
      },
      "create-change-set": {
        "options": [
          "--stack-name",
          "--template-body",
          "--template-url",
          "--use-previous-template",
          "--parameters",
          "--capabilities",
          "--resource-types",
          "--role-arn",
          "--rollback-configuration",
          "--notification-arns",
          "--tags",
          "--change-set-name",
          "--client-token",
          "--description",
          "--change-set-type",
          "--resources-to-import",
          "--include-nested-stacks",
          "--on-stack-failure",
          "--import-existing-resources",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation create-change-set --stack-name my-application --change-set-name my-change-set --template-body file://template.yaml --capabilities CAPABILITY_IAM"
        ]
      },
      "create-generated-template": {
        "options": [
          "--resources",
          "--generated-template-name",
          "--stack-name",
          "--template-configuration",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-stack": {
        "options": [
          "--stack-name",
          "--template-body",
          "--template-url",
          "--parameters",
          "--disable-rollback",
          "--rollback-configuration",
          "--timeout-in-minutes",
          "--notification-arns",
          "--capabilities",
          "--resource-types",
          "--role-arn",
          "--on-failure",
          "--stack-policy-body",
          "--stack-policy-url",
          "--tags",
          "--client-request-token",
          "--enable-termination-protection",
          "--retain-except-on-create",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation create-stack --stack-name myteststack --template-body file://sampletemplate.json --parameters ParameterKey=KeyPairName,ParameterValue=TestKey ParameterKey=SubnetIDs,ParameterValue=SubnetID1 ,SubnetID2"
        ]
      },
      "create-stack-instances": {
        "options": [
          "--stack-set-name",
          "--accounts",
          "--deployment-targets",
          "--regions",
          "--parameter-overrides",
          "--operation-preferences",
          "--operation-id",
          "--call-as",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation create-stack-instances --stack-set-name my-stack-set --accounts 123456789012 223456789012 --regions us-east-1 us-east-2 us-west-1 us-west-2 --operation-preferences FailureToleranceCount=7"
        ]
      },
      "create-stack-refactor": {
        "options": [
          "--description",
          "--enable-stack-creation",
          "--resource-mappings",
          "--stack-definitions",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-stack-set": {
        "options": [
          "--stack-set-name",
          "--description",
          "--template-body",
          "--template-url",
          "--stack-id",
          "--parameters",
          "--capabilities",
          "--tags",
          "--administration-role-arn",
          "--execution-role-name",
          "--permission-model",
          "--auto-deployment",
          "--call-as",
          "--client-request-token",
          "--managed-execution",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation create-stack-set --stack-set-name my-stack-set --template-body file://template.yaml --description \"SNS topic\""
        ]
      },
      "deactivate-organizations-access": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "deactivate-type": {
        "options": [
          "--type-name",
          "--type",
          "--arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation deactivate-type --region us-west-2 --type MODULE --type-name Example::Test::Type::MODULE"
        ]
      },
      "delete-change-set": {
        "options": [
          "--change-set-name",
          "--stack-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation delete-change-set --stack-name my-stack --change-set-name my-change-set",
          "aws cloudformation delete-change-set --change-set-name arn:aws:cloudformation:us-east-2:123456789012:changeSet/my-change-set/4eca1a01-e285-xmpl-8026-9a1967bfb4b0"
        ]
      },
      "delete-generated-template": {
        "options": [
          "--generated-template-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-stack": {
        "options": [
          "--stack-name",
          "--retain-resources",
          "--role-arn",
          "--client-request-token",
          "--deletion-mode",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation delete-stack --stack-name my-stack"
        ]
      },
      "delete-stack-instances": {
        "options": [
          "--stack-set-name",
          "--accounts",
          "--deployment-targets",
          "--regions",
          "--operation-preferences",
          "--retain-stacks",
          "--operation-id",
          "--call-as",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation delete-stack-instances --stack-set-name my-stack-set --accounts 123456789012 567890123456 --regions us-east-1 us-west-1 --no-retain-stacks"
        ]
      },
      "delete-stack-set": {
        "options": [
          "--stack-set-name",
          "--call-as",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation delete-stack-set --stack-set-name my-stack-set"
        ]
      },
      "deploy": {
        "options": [
          "--template-file",
          "--stack-name",
          "--s3-bucket",
          "--force-upload",
          "--s3-prefix",
          "--kms-key-id",
          "--parameter-overrides",
          "--capabilities",
          "--no-execute-changeset",
          "--disable-rollback",
          "--role-arn",
          "--notification-arns",
          "--fail-on-empty-changeset",
          "--tags"
        ],
        "examples": [
          "aws cloudformation deploy --template-file /path_to_template/template.json --stack-name my-new-stack --parameter-overrides Key1=Value1 Key2=Value2 --tags Key1=Value1 Key2=Value2",
          "aws cloudformation deploy --template-file /path_to_template/template.json --stack-name my-new-stack --parameter-overrides file://path_to_parameters/parameters.json --tags Key1=Value1 Key2=Value2"
        ]
      },
      "deregister-type": {
        "options": [
          "--arn",
          "--type",
          "--type-name",
          "--version-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation deregister-type --type RESOURCE --type-name My::Logs::LogGroup --version-id 00000002"
        ]
      },
      "describe-account-limits": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation describe-account-limits"
        ]
      },
      "describe-change-set": {
        "options": [
          "--change-set-name",
          "--stack-name",
          "--include-property-values",
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation describe-change-set --change-set-name my-change-set --stack-name my-stack",
          "aws cloudformation describe-change-set --change-set-name arn:aws:cloudformation:us-west-2:123456789012:changeSet/my-change-set/bc9555ba-a949-xmpl-bfb8-f41d04ec5784"
        ]
      },
      "describe-change-set-hooks": {
        "options": [
          "--change-set-name",
          "--stack-name",
          "--next-token",
          "--logical-resource-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-generated-template": {
        "options": [
          "--generated-template-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-organizations-access": {
        "options": [
          "--call-as",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-publisher": {
        "options": [
          "--publisher-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation describe-publisher --region us-west-2 --publisher-id 000q6TfUovXsEMmgKowxDZLlwqr2QUsh"
        ]
      },
      "describe-resource-scan": {
        "options": [
          "--resource-scan-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-stack-drift-detection-status": {
        "options": [
          "--stack-drift-detection-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation describe-stack-drift-detection-status --stack-drift-detection-id 1a229160-e4d9-xmpl-ab67-0a4f93df83d4"
        ]
      },
      "describe-stack-events": {
        "options": [
          "--stack-name",
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation describe-stack-events --stack-name my-stack --max-items 2"
        ]
      },
      "describe-stack-instance": {
        "options": [
          "--stack-set-name",
          "--stack-instance-account",
          "--stack-instance-region",
          "--call-as",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation describe-stack-instance --stack-set-name my-stack-set --stack-instance-account 123456789012 --stack-instance-region us-west-2"
        ]
      },
      "describe-stack-refactor": {
        "options": [
          "--stack-refactor-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-stack-resource": {
        "options": [
          "--stack-name",
          "--logical-resource-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation describe-stack-resource --stack-name MyStack --logical-resource-id MyFunction"
        ]
      },
      "describe-stack-resource-drifts": {
        "options": [
          "--stack-name",
          "--stack-resource-drift-status-filters",
          "--next-token",
          "--max-results",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation describe-stack-resource-drifts --stack-name my-stack"
        ]
      },
      "describe-stack-resources": {
        "options": [
          "--stack-name",
          "--logical-resource-id",
          "--physical-resource-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation describe-stack-resources --stack-name my-stack"
        ]
      },
      "describe-stack-set": {
        "options": [
          "--stack-set-name",
          "--call-as",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation describe-stack-set --stack-set-name my-stack-set"
        ]
      },
      "describe-stack-set-operation": {
        "options": [
          "--stack-set-name",
          "--operation-id",
          "--call-as",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation describe-stack-set-operation --stack-set-name enable-config --operation-id 35d45ebc-ed88-xmpl-ab59-0197a1fc83a0"
        ]
      },
      "describe-stacks": {
        "options": [
          "--stack-name",
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation describe-stacks --stack-name myteststack"
        ]
      },
      "describe-type": {
        "options": [
          "--type",
          "--type-name",
          "--arn",
          "--version-id",
          "--publisher-id",
          "--public-version-number",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation describe-type --type-name My::Logs::LogGroup --type RESOURCE"
        ]
      },
      "describe-type-registration": {
        "options": [
          "--registration-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation describe-type-registration --registration-token a1b2c3d4-5678-90ab-cdef-EXAMPLE11111"
        ]
      },
      "detect-stack-drift": {
        "options": [
          "--stack-name",
          "--logical-resource-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation detect-stack-drift --stack-name my-stack"
        ]
      },
      "detect-stack-resource-drift": {
        "options": [
          "--stack-name",
          "--logical-resource-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation detect-stack-resource-drift --stack-name MyStack --logical-resource-id MyFunction"
        ]
      },
      "detect-stack-set-drift": {
        "options": [
          "--stack-set-name",
          "--operation-preferences",
          "--operation-id",
          "--call-as",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation detect-stack-set-drift --stack-set-name stack-set-drift-example"
        ]
      },
      "estimate-template-cost": {
        "options": [
          "--template-body",
          "--template-url",
          "--parameters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation estimate-template-cost --template-body file://template.yaml"
        ]
      },
      "execute-change-set": {
        "options": [
          "--change-set-name",
          "--stack-name",
          "--client-request-token",
          "--disable-rollback",
          "--retain-except-on-create",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation execute-change-set --change-set-name my-change-set --stack-name my-stack",
          "aws cloudformation execute-change-set --change-set-name arn:aws:cloudformation:us-west-2:123456789012:changeSet/my-change-set/bc9555ba-a949-xmpl-bfb8-f41d04ec5784"
        ]
      },
      "execute-stack-refactor": {
        "options": [
          "--stack-refactor-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-generated-template": {
        "options": [
          "--format",
          "--generated-template-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-stack-policy": {
        "options": [
          "--stack-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation get-stack-policy --stack-name my-stack"
        ]
      },
      "get-template": {
        "options": [
          "--stack-name",
          "--change-set-name",
          "--template-stage",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation get-template --stack-name myteststack"
        ]
      },
      "get-template-summary": {
        "options": [
          "--template-body",
          "--template-url",
          "--stack-name",
          "--stack-set-name",
          "--call-as",
          "--template-summary-config",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation get-template-summary --template-body file://template.yaml"
        ]
      },
      "help": {
        "options": [],
        "examples": []
      },
      "import-stacks-to-stack-set": {
        "options": [
          "--stack-set-name",
          "--stack-ids",
          "--stack-ids-url",
          "--organizational-unit-ids",
          "--operation-preferences",
          "--operation-id",
          "--call-as",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-change-sets": {
        "options": [
          "--stack-name",
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation list-change-sets --stack-name my-stack"
        ]
      },
      "list-exports": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation list-exports"
        ]
      },
      "list-generated-templates": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-hook-results": {
        "options": [
          "--target-type",
          "--target-id",
          "--next-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-imports": {
        "options": [
          "--export-name",
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation list-imports --export-name private-vpc-vpcid"
        ]
      },
      "list-resource-scan-related-resources": {
        "options": [
          "--resource-scan-id",
          "--resources",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-resource-scan-resources": {
        "options": [
          "--resource-scan-id",
          "--resource-identifier",
          "--resource-type-prefix",
          "--tag-key",
          "--tag-value",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-resource-scans": {
        "options": [
          "--scan-type-filter",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-stack-instance-resource-drifts": {
        "options": [
          "--stack-set-name",
          "--next-token",
          "--max-results",
          "--stack-instance-resource-drift-statuses",
          "--stack-instance-account",
          "--stack-instance-region",
          "--operation-id",
          "--call-as",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-stack-instances": {
        "options": [
          "--stack-set-name",
          "--filters",
          "--stack-instance-account",
          "--stack-instance-region",
          "--call-as",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation list-stack-instances --stack-set-name enable-config"
        ]
      },
      "list-stack-refactor-actions": {
        "options": [
          "--stack-refactor-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-stack-refactors": {
        "options": [
          "--execution-status-filter",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-stack-resources": {
        "options": [
          "--stack-name",
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation list-stack-resources --stack-name my-stack"
        ]
      },
      "list-stack-set-auto-deployment-targets": {
        "options": [
          "--stack-set-name",
          "--next-token",
          "--max-results",
          "--call-as",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-stack-set-operation-results": {
        "options": [
          "--stack-set-name",
          "--operation-id",
          "--call-as",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation list-stack-set-operation-results --stack-set-name enable-config --operation-id 35d45ebc-ed88-xmpl-ab59-0197a1fc83a0"
        ]
      },
      "list-stack-set-operations": {
        "options": [
          "--stack-set-name",
          "--call-as",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation list-stack-set-operations --stack-set-name my-stack-set"
        ]
      },
      "list-stack-sets": {
        "options": [
          "--status",
          "--call-as",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation list-stack-sets"
        ]
      },
      "list-stacks": {
        "options": [
          "--stack-status-filter",
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation list-stacks --stack-status-filter CREATE_COMPLETE"
        ]
      },
      "list-type-registrations": {
        "options": [
          "--type",
          "--type-name",
          "--type-arn",
          "--registration-status-filter",
          "--max-results",
          "--next-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation list-type-registrations --type RESOURCE --type-name My::Logs::LogGroup --registration-status-filter COMPLETE"
        ]
      },
      "list-type-versions": {
        "options": [
          "--type",
          "--type-name",
          "--arn",
          "--max-results",
          "--next-token",
          "--deprecated-status",
          "--publisher-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation list-type-versions --endpoint https://example.com --region us-west-2 --type RESOURCE --type-name My::Resource::Example --publisher-id 123456789012"
        ]
      },
      "list-types": {
        "options": [
          "--visibility",
          "--provisioning-type",
          "--deprecated-status",
          "--type",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation list-types"
        ]
      },
      "package": {
        "options": [
          "--template-file",
          "--s3-bucket",
          "--s3-prefix",
          "--kms-key-id",
          "--output-template-file",
          "--use-json",
          "--force-upload",
          "--metadata"
        ],
        "examples": [
          "aws cloudformation package --template-file /path_to_template/template.json --s3-bucket bucket-name --output-template-file packaged-template.json --use-json"
        ]
      },
      "publish-type": {
        "options": [
          "--type",
          "--arn",
          "--type-name",
          "--public-version-number",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation publish-type --region us-west-2 --type RESOURCE --type-name Example::Test::1234567890abcdef0"
        ]
      },
      "record-handler-progress": {
        "options": [
          "--bearer-token",
          "--operation-status",
          "--current-operation-status",
          "--status-message",
          "--error-code",
          "--resource-model",
          "--client-request-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "register-publisher": {
        "options": [
          "--accept-terms-and-conditions",
          "--connection-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation register-publisher --region us-west-2 --accept-terms-and-conditions"
        ]
      },
      "register-type": {
        "options": [
          "--type",
          "--type-name",
          "--schema-handler-package",
          "--logging-config",
          "--execution-role-arn",
          "--client-request-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation register-type --type-name My::Organization::ResourceName --schema-handler-package s3://bucket_name/my-organization-resource_name.zip --type RESOURCE"
        ]
      },
      "rollback-stack": {
        "options": [
          "--stack-name",
          "--role-arn",
          "--client-request-token",
          "--retain-except-on-create",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "set-stack-policy": {
        "options": [
          "--stack-name",
          "--stack-policy-body",
          "--stack-policy-url",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation set-stack-policy --stack-name my-stack --stack-policy-body file://stack-policy.json"
        ]
      },
      "set-type-configuration": {
        "options": [
          "--type-arn",
          "--configuration",
          "--configuration-alias",
          "--type-name",
          "--type",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation set-type-configuration --region us-west-2 --type RESOURCE --type-name Example::Test::Type --configuration-alias default --configuration \"{ \"CredentialKey \": \"testUserCredential \"}\""
        ]
      },
      "set-type-default-version": {
        "options": [
          "--arn",
          "--type",
          "--type-name",
          "--version-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation set-type-default-version --type RESOURCE --type-name My::Logs::LogGroup --version-id 00000003"
        ]
      },
      "signal-resource": {
        "options": [
          "--stack-name",
          "--logical-resource-id",
          "--unique-id",
          "--status",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation signal-resource --stack-name my-stack --logical-resource-id MyWaitCondition --unique-id 1234 --status SUCCESS"
        ]
      },
      "start-resource-scan": {
        "options": [
          "--client-request-token",
          "--scan-filters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "stop-stack-set-operation": {
        "options": [
          "--stack-set-name",
          "--operation-id",
          "--call-as",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation stop-stack-set-operation --stack-set-name my-stack-set --operation-id 1261cd27-490b-xmpl-ab42-793a896c69e6"
        ]
      },
      "test-type": {
        "options": [
          "--arn",
          "--type",
          "--type-name",
          "--version-id",
          "--log-delivery-bucket",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation test-type --arn arn:aws:cloudformation:us-west-2:123456789012:type/resource/Sample-Test-Resource123/00000001"
        ]
      },
      "update-generated-template": {
        "options": [
          "--generated-template-name",
          "--new-generated-template-name",
          "--add-resources",
          "--remove-resources",
          "--refresh-all-resources",
          "--template-configuration",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-stack": {
        "options": [
          "--stack-name",
          "--template-body",
          "--template-url",
          "--use-previous-template",
          "--stack-policy-during-update-body",
          "--stack-policy-during-update-url",
          "--parameters",
          "--capabilities",
          "--resource-types",
          "--role-arn",
          "--rollback-configuration",
          "--stack-policy-body",
          "--stack-policy-url",
          "--notification-arns",
          "--tags",
          "--disable-rollback",
          "--client-request-token",
          "--retain-except-on-create",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation update-stack --stack-name mystack --template-url https://s3.amazonaws.com/sample/updated.template --parameters ParameterKey=KeyPairName,ParameterValue=SampleKeyPair ParameterKey=SubnetIDs,ParameterValue=SampleSubnetID1 ,SampleSubnetID2",
          "aws cloudformation update-stack --stack-name mystack --template-url https://s3.amazonaws.com/sample/updated.template --parameters ParameterKey=KeyPairName,UsePreviousValue=true ParameterKey=SubnetIDs,ParameterValue=SampleSubnetID1 ,UpdatedSampleSubnetID2",
          "aws cloudformation update-stack --stack-name mystack --use-previous-template --notification-arns \"arn:aws:sns:use-east-1:123456789012:mytopic1\" \"arn:aws:sns:us-east-1:123456789012:mytopic2\""
        ]
      },
      "update-stack-instances": {
        "options": [
          "--stack-set-name",
          "--accounts",
          "--deployment-targets",
          "--regions",
          "--parameter-overrides",
          "--operation-preferences",
          "--operation-id",
          "--call-as",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation update-stack-instances --stack-set-name my-stack-set --accounts 123456789012 567890123456 --regions us-east-1 us-west-2 --operation-preferences FailureToleranceCount=3"
        ]
      },
      "update-stack-set": {
        "options": [
          "--stack-set-name",
          "--description",
          "--template-body",
          "--template-url",
          "--use-previous-template",
          "--parameters",
          "--capabilities",
          "--tags",
          "--operation-preferences",
          "--administration-role-arn",
          "--execution-role-name",
          "--deployment-targets",
          "--permission-model",
          "--auto-deployment",
          "--operation-id",
          "--accounts",
          "--regions",
          "--call-as",
          "--managed-execution",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation update-stack-set --stack-set-name my-stack-set --use-previous-template --tags Key=Owner,Value=IT"
        ]
      },
      "update-termination-protection": {
        "options": [
          "--enable-termination-protection",
          "--stack-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation update-termination-protection --stack-name my-stack --enable-termination-protection"
        ]
      },
      "validate-template": {
        "options": [
          "--template-body",
          "--template-url",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudformation validate-template --template-body file://sampletemplate.json"
        ]
      },
      "wait": {
        "options": [],
        "examples": []
      }
    }
  }
};
