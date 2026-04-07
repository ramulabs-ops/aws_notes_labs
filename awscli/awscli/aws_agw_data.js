window.awsCliDataChunk = {
  "apigateway": {
    "label": "Apigateway",
    "actions": {
      "create-api-key": {
        "options": [
          "--name",
          "--description",
          "--enabled",
          "--generate-distinct-id",
          "--value",
          "--stage-keys",
          "--customer-id",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway create-api-key --name 'Dev API Key' --description 'Used for development' --enabled --stage-keys restApiId='a1b2c3d4e5',stageName='dev'"
        ]
      },
      "create-authorizer": {
        "options": [
          "--rest-api-id",
          "--name",
          "--type",
          "--provider-arns",
          "--auth-type",
          "--authorizer-uri",
          "--authorizer-credentials",
          "--identity-source",
          "--identity-validation-expression",
          "--authorizer-result-ttl-in-seconds",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway create-authorizer --rest-api-id 1234123412 --name 'First_Token_Custom_Authorizer' --type TOKEN --authorizer-uri 'arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:123412341234:function:customAuthFunction/invocations' --identity-source 'method.request.header.Authorization' --authorizer-result-ttl-in-seconds 300",
          "aws apigateway create-authorizer --rest-api-id 1234123412 --name 'First_Cognito_Custom_Authorizer' --type COGNITO_USER_POOLS --provider-arns 'arn:aws:cognito-idp:us-east-1:123412341234:userpool/us-east-1_aWcZeQbuD' --identity-source 'method.request.header.Authorization'",
          "aws apigateway create-authorizer --rest-api-id 1234123412 --name 'First_Request_Custom_Authorizer' --type REQUEST --authorizer-uri 'arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:123412341234:function:customAuthFunction/invocations' --identity-source 'method.request.header.Authorization,context.accountId' --authorizer-result-ttl-in-seconds 300"
        ]
      },
      "create-base-path-mapping": {
        "options": [
          "--domain-name",
          "--domain-name-id",
          "--base-path",
          "--rest-api-id",
          "--stage",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway create-base-path-mapping --domain-name subdomain.domain.tld --rest-api-id 1234123412 --stage prod --base-path v1"
        ]
      },
      "create-deployment": {
        "options": [
          "--rest-api-id",
          "--stage-name",
          "--stage-description",
          "--description",
          "--cache-cluster-enabled",
          "--cache-cluster-size",
          "--variables",
          "--canary-settings",
          "--tracing-enabled",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway create-deployment --rest-api-id 1234123412 --stage-name dev --stage-description 'Development Stage' --description 'First deployment to the dev stage'",
          "aws apigateway create-deployment --rest-api-id 1234123412 --stage-name dev --description 'Second deployment to the dev stage'",
          "aws apigateway create-deployment --rest-api-id 1234123412 --stage-"
        ]
      },
      "create-documentation-part": {
        "options": [
          "--rest-api-id",
          "--location",
          "--properties",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-documentation-version": {
        "options": [
          "--rest-api-id",
          "--documentation-version",
          "--stage-name",
          "--description",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-domain-name": {
        "options": [
          "--domain-name",
          "--certificate-name",
          "--certificate-body",
          "--certificate-private-key",
          "--certificate-chain",
          "--certificate-arn",
          "--regional-certificate-name",
          "--regional-certificate-arn",
          "--endpoint-configuration",
          "--tags",
          "--security-policy",
          "--mutual-tls-authentication",
          "--ownership-verification-certificate-arn",
          "--policy",
          "--routing-mode",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway create-domain-name --domain-name 'my.domain.tld' --certificate-name 'my.domain.tld cert' --certificate-arn 'arn:aws:acm:us-east-1:012345678910:certificate/fb1b9770-a305-495d-aefb-27e5e101ff3'",
          "aws apigateway create-domain-name --domain-name 'my.private.domain.tld' --certificate-name 'my.domain.tld cert' --certificate-arn 'arn:aws:acm:us-east-1:012345678910:certificate/fb1b9770-a305-495d-aefb-27e5e101ff3' --endpoint-configuration '{\"types\": [\"PRIVATE\"]}' --security-policy 'TLS_1_2' --policy file://policy.json"
        ]
      },
      "create-domain-name-access-association": {
        "options": [
          "--domain-name-arn",
          "--access-association-source-type",
          "--access-association-source",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway create-domain-name-access-association --domain-name-arn arn:aws:apigateway:us-west-2:111122223333:/domainnames/my.private.domain.tld+abcd1234 --access-association-source vpce-abcd1234efg --access-association-source-type VPCE"
        ]
      },
      "create-model": {
        "options": [
          "--rest-api-id",
          "--name",
          "--description",
          "--schema",
          "--content-type",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway create-model --rest-api-id 1234123412 --name 'firstModel' --description 'The First Model' --content-type 'application/json' --schema '{ \"$schema\": \"http://json-schema.org/draft-04/schema#\", \"title\": \"firstModel\", \"type\": \"object\", \"properties\": { \"firstProperty\" : { \"type\": \"object\", \"properties\": { \"key\": { \"type\": \"string\" } } } } }'"
        ]
      },
      "create-request-validator": {
        "options": [
          "--rest-api-id",
          "--name",
          "--validate-request-body",
          "--validate-request-parameters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-resource": {
        "options": [
          "--rest-api-id",
          "--parent-id",
          "--path-part",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway create-resource --rest-api-id 1234123412 --parent-id a1b2c3 --path-part 'new-resource'"
        ]
      },
      "create-rest-api": {
        "options": [
          "--name",
          "--description",
          "--clone-from",
          "--binary-media-types",
          "--minimum-compression-size",
          "--api-key-source",
          "--endpoint-configuration",
          "--policy",
          "--tags",
          "--disable-execute-api-endpoint",
          "--api-version",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway create-rest-api --name 'My First API' --description 'This is my first API'",
          "aws apigateway create-rest-api --name 'Copy of My First API' --description 'This is a copy of my first API' --clone-from 1234123412"
        ]
      },
      "create-stage": {
        "options": [
          "--rest-api-id",
          "--stage-name",
          "--deployment-id",
          "--description",
          "--cache-cluster-enabled",
          "--cache-cluster-size",
          "--variables",
          "--documentation-version",
          "--canary-settings",
          "--tracing-enabled",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway create-stage --rest-api-id 1234123412 --stage-name 'dev' --description 'Development stage' --deployment-id a1b2c3",
          "aws apigateway create-stage --rest-api-id 1234123412 --stage-name 'dev' --description 'Development stage' --deployment-id a1b2c3 --variables key='value',otherKey='otherValue'"
        ]
      },
      "create-usage-plan": {
        "options": [
          "--name",
          "--description",
          "--api-stages",
          "--throttle",
          "--quota",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway create-usage-plan --name \"New Usage Plan\" --description \"A new usage plan\" --throttle burstLimit=10,rateLimit=5 --quota limit=500,offset=0,period=MONTH"
        ]
      },
      "create-usage-plan-key": {
        "options": [
          "--usage-plan-id",
          "--key-id",
          "--key-type",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway create-usage-plan-key --usage-plan-id a1b2c3 --key-type \"API_KEY\" --key-id 4vq3yryqm5"
        ]
      },
      "create-vpc-link": {
        "options": [
          "--name",
          "--description",
          "--target-arns",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-api-key": {
        "options": [
          "--api-key",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-api-key --api-key 8bklk8bl1k3sB38D9B3l0enyWT8c09B30lkq0blk"
        ]
      },
      "delete-authorizer": {
        "options": [
          "--rest-api-id",
          "--authorizer-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-authorizer --rest-api-id 1234123412 --authorizer-id 7gkfbo"
        ]
      },
      "delete-base-path-mapping": {
        "options": [
          "--domain-name",
          "--domain-name-id",
          "--base-path",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-base-path-mapping --domain-name 'api.domain.tld' --base-path 'dev'"
        ]
      },
      "delete-client-certificate": {
        "options": [
          "--client-certificate-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-client-certificate --client-certificate-id a1b2c3"
        ]
      },
      "delete-deployment": {
        "options": [
          "--rest-api-id",
          "--deployment-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-deployment --rest-api-id 1234123412 --deployment-id a1b2c3"
        ]
      },
      "delete-documentation-part": {
        "options": [
          "--rest-api-id",
          "--documentation-part-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-documentation-version": {
        "options": [
          "--rest-api-id",
          "--documentation-version",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-domain-name": {
        "options": [
          "--domain-name",
          "--domain-name-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-domain-name --domain-name 'api.domain.tld'"
        ]
      },
      "delete-domain-name-access-association": {
        "options": [
          "--domain-name-access-association-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-domain-name-access-association --domain-name-access-association-arn arn:aws:apigateway:us-west-2:012345678910:/domainnameaccessassociations/domainname/my.private.domain.tld/vpcesource/vpce-abcd1234efg"
        ]
      },
      "delete-gateway-response": {
        "options": [
          "--rest-api-id",
          "--response-type",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-integration": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-integration --rest-api-id 1234123412 --resource-id a1b2c3 --http-method GET"
        ]
      },
      "delete-integration-response": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--status-code",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-integration-response --rest-api-id 1234123412 --resource-id a1b2c3 --http-method GET --status-code 200"
        ]
      },
      "delete-method": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-method --rest-api-id 1234123412 --resource-id a1b2c3 --http-method GET"
        ]
      },
      "delete-method-response": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--status-code",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-method-response --rest-api-id 1234123412 --resource-id a1b2c3 --http-method GET --status-code 200"
        ]
      },
      "delete-model": {
        "options": [
          "--rest-api-id",
          "--model-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-model --rest-api-id 1234123412 --model-name 'customModel'"
        ]
      },
      "delete-request-validator": {
        "options": [
          "--rest-api-id",
          "--request-validator-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-resource": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-resource --rest-api-id 1234123412 --resource-id a1b2c3"
        ]
      },
      "delete-rest-api": {
        "options": [
          "--rest-api-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-rest-api --rest-api-id 1234123412"
        ]
      },
      "delete-stage": {
        "options": [
          "--rest-api-id",
          "--stage-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-stage --rest-api-id 1234123412 --stage-name 'dev'"
        ]
      },
      "delete-usage-plan": {
        "options": [
          "--usage-plan-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-usage-plan --usage-plan-id a1b2c3"
        ]
      },
      "delete-usage-plan-key": {
        "options": [
          "--usage-plan-id",
          "--key-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway delete-usage-plan-key --usage-plan-id a1b2c3 --key-id 1NbjQzMReAkeEQPNAW8r3dXsU2rDD7fc7f2Sipnu"
        ]
      },
      "delete-vpc-link": {
        "options": [
          "--vpc-link-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "flush-stage-authorizers-cache": {
        "options": [
          "--rest-api-id",
          "--stage-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway flush-stage-authorizers-cache --rest-api-id 1234123412 --stage-name dev"
        ]
      },
      "flush-stage-cache": {
        "options": [
          "--rest-api-id",
          "--stage-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway flush-stage-cache --rest-api-id 1234123412 --stage-name dev"
        ]
      },
      "generate-client-certificate": {
        "options": [
          "--description",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway generate-client-certificate --description 'My First Client Certificate'"
        ]
      },
      "get-account": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-account"
        ]
      },
      "get-api-key": {
        "options": [
          "--api-key",
          "--include-value",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-api-key --api-key 8bklk8bl1k3sB38D9B3l0enyWT8c09B30lkq0blk"
        ]
      },
      "get-api-keys": {
        "options": [
          "--name-query",
          "--customer-id",
          "--include-values",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-api-keys"
        ]
      },
      "get-authorizer": {
        "options": [
          "--rest-api-id",
          "--authorizer-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-authorizer --rest-api-id 1234123412 --authorizer-id gfi4n3"
        ]
      },
      "get-authorizers": {
        "options": [
          "--rest-api-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-authorizers --rest-api-id 1234123412"
        ]
      },
      "get-base-path-mapping": {
        "options": [
          "--domain-name",
          "--domain-name-id",
          "--base-path",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-base-path-mapping --domain-name subdomain.domain.tld --base-path v1"
        ]
      },
      "get-base-path-mappings": {
        "options": [
          "--domain-name",
          "--domain-name-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-base-path-mappings --domain-name subdomain.domain.tld"
        ]
      },
      "get-client-certificate": {
        "options": [
          "--client-certificate-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-client-certificate --client-certificate-id a1b2c3"
        ]
      },
      "get-client-certificates": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-client-certificates"
        ]
      },
      "get-deployment": {
        "options": [
          "--rest-api-id",
          "--deployment-id",
          "--embed",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-deployment --rest-api-id 1234123412 --deployment-id ztt4m2"
        ]
      },
      "get-deployments": {
        "options": [
          "--rest-api-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-deployments --rest-api-id 1234123412"
        ]
      },
      "get-documentation-part": {
        "options": [
          "--rest-api-id",
          "--documentation-part-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-documentation-parts": {
        "options": [
          "--rest-api-id",
          "--type",
          "--name-query",
          "--path",
          "--location-status",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-documentation-version": {
        "options": [
          "--rest-api-id",
          "--documentation-version",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-documentation-versions": {
        "options": [
          "--rest-api-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-domain-name": {
        "options": [
          "--domain-name",
          "--domain-name-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-domain-name --domain-name api.domain.tld",
          "aws apigateway get-domain-name --domain-name api.private.domain.tld --domain-name-id abcd1234"
        ]
      },
      "get-domain-name-access-associations": {
        "options": [
          "--position",
          "--limit",
          "--resource-owner",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-domain-name-access-associations",
          "aws apigateway get-domain-name-access-associations --resource-owner SELF"
        ]
      },
      "get-domain-names": {
        "options": [
          "--resource-owner",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-domain-names",
          "aws apigateway get-domain-names --resource-owner SELF",
          "aws apigateway get-domain-names --resource-owner OTHER_ACCOUNTS"
        ]
      },
      "get-export": {
        "options": [
          "--rest-api-id",
          "--stage-name",
          "--export-type",
          "--parameters",
          "--accepts"
        ],
        "examples": [
          "aws apigateway get-export --rest-api-id a1b2c3d4e5 --stage-name dev --export-type swagger /path/to/filename.json",
          "aws apigateway get-export --parameters extensions='integrations' --rest-api-id a1b2c3d4e5 --stage-name dev --export-type swagger /path/to/filename.json",
          "aws apigateway get-export --parameters extensions='postman' --rest-api-id a1b2c3d4e5 --stage-name dev --export-type swagger /path/to/filename.json"
        ]
      },
      "get-gateway-response": {
        "options": [
          "--rest-api-id",
          "--response-type",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-gateway-responses": {
        "options": [
          "--rest-api-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-integration": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-integration --rest-api-id 1234123412 --resource-id y9h6rt --http-method GET"
        ]
      },
      "get-integration-response": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--status-code",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-integration-response --rest-api-id 1234123412 --resource-id y9h6rt --http-method GET --status-code 200"
        ]
      },
      "get-method": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-method --rest-api-id 1234123412 --resource-id y9h6rt --http-method GET"
        ]
      },
      "get-method-response": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--status-code",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-method-response --rest-api-id 1234123412 --resource-id y9h6rt --http-method GET --status-code 200"
        ]
      },
      "get-model": {
        "options": [
          "--rest-api-id",
          "--model-name",
          "--flatten",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-model --rest-api-id 1234123412 --model-name Empty"
        ]
      },
      "get-model-template": {
        "options": [
          "--rest-api-id",
          "--model-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-model-template --rest-api-id 1234123412 --model-name Empty"
        ]
      },
      "get-models": {
        "options": [
          "--rest-api-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-models --rest-api-id 1234123412"
        ]
      },
      "get-request-validator": {
        "options": [
          "--rest-api-id",
          "--request-validator-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-request-validators": {
        "options": [
          "--rest-api-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-resource": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--embed",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-resource --rest-api-id 1234123412 --resource-id zwo0y3"
        ]
      },
      "get-resources": {
        "options": [
          "--rest-api-id",
          "--embed",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-resources --rest-api-id 1234123412"
        ]
      },
      "get-rest-api": {
        "options": [
          "--rest-api-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-rest-api --rest-api-id 1234123412"
        ]
      },
      "get-rest-apis": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-rest-apis"
        ]
      },
      "get-sdk": {
        "options": [
          "--rest-api-id",
          "--stage-name",
          "--sdk-type",
          "--parameters"
        ],
        "examples": [
          "aws apigateway get-sdk --rest-api-id 1234123412 --stage-name dev --sdk-type android --parameters groupId='com.mycompany',invokerPackage='com.mycompany.clientsdk',artifactId='Mycompany-client',artifactVersion='1.0.0' /path/to/android_sdk.zip",
          "aws apigateway get-sdk --rest-api-id 1234123412 --stage-name dev --sdk-type objectivec --parameters classPrefix='myprefix' /path/to/iOS_sdk.zip",
          "aws apigateway get-sdk --rest-api-id 1234123412 --stage-name dev --sdk-type javascript /path/to/javascript_sdk.zip"
        ]
      },
      "get-sdk-type": {
        "options": [
          "--id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-sdk-types": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-stage": {
        "options": [
          "--rest-api-id",
          "--stage-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-stage --rest-api-id 1234123412 --stage-name dev"
        ]
      },
      "get-stages": {
        "options": [
          "--rest-api-id",
          "--deployment-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-stages --rest-api-id 1234123412"
        ]
      },
      "get-tags": {
        "options": [
          "--resource-arn",
          "--position",
          "--limit",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-usage": {
        "options": [
          "--usage-plan-id",
          "--key-id",
          "--start-date",
          "--end-date",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-usage --usage-plan-id a1b2c3 --start-date \"2016-08-16\" --end-date \"2016-08-17\""
        ]
      },
      "get-usage-plan": {
        "options": [
          "--usage-plan-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-usage-plan --usage-plan-id a1b2c3"
        ]
      },
      "get-usage-plan-key": {
        "options": [
          "--usage-plan-id",
          "--key-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-usage-plan-key --usage-plan-id a1b2c3 --key-id 1NbjQzMReAkeEQPNAW8r3dXsU2rDD7fc7f2Sipnu"
        ]
      },
      "get-usage-plan-keys": {
        "options": [
          "--usage-plan-id",
          "--name-query",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-usage-plan-keys --usage-plan-id a1b2c3"
        ]
      },
      "get-usage-plans": {
        "options": [
          "--key-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway get-usage-plans"
        ]
      },
      "get-vpc-link": {
        "options": [
          "--vpc-link-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-vpc-links": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "help": {
        "options": [],
        "examples": []
      },
      "import-api-keys": {
        "options": [
          "--body",
          "--format",
          "--fail-on-warnings",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "import-documentation-parts": {
        "options": [
          "--rest-api-id",
          "--mode",
          "--fail-on-warnings",
          "--body",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "import-rest-api": {
        "options": [
          "--fail-on-warnings",
          "--parameters",
          "--body",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway import-rest-api --body 'fileb:///path/to/API_Swagger_template.json'"
        ]
      },
      "put-gateway-response": {
        "options": [
          "--rest-api-id",
          "--response-type",
          "--status-code",
          "--response-parameters",
          "--response-templates",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "put-integration": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--type",
          "--integration-http-method",
          "--uri",
          "--connection-type",
          "--connection-id",
          "--credentials",
          "--request-parameters",
          "--request-templates",
          "--passthrough-behavior",
          "--cache-namespace",
          "--cache-key-parameters",
          "--content-handling",
          "--timeout-in-millis",
          "--tls-config",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway put-integration --rest-api-id 1234123412 --resource-id a1b2c3 --http-method GET --type MOCK --request-templates '{ \"application/json\": \"{ \"statusCode \": 200}\" }'",
          "aws apigateway put-integration --rest-api-id 1234123412 --resource-id a1b2c3 --http-method GET --type HTTP --integration-http-method GET --uri 'https://domain.tld/path'",
          "aws apigateway put-integration --rest-api-id 1234123412 --resource-id a1b2c3 --http-method GET --type AWS --integration-http-method POST --uri 'arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:123412341234:function:function_name/invocations'"
        ]
      },
      "put-integration-response": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--status-code",
          "--selection-pattern",
          "--response-parameters",
          "--response-templates",
          "--content-handling",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway put-integration-response --rest-api-id 1234123412 --resource-id a1b2c3 --http-method GET --status-code 200 --selection-pattern \"\" --response-templates '{\"application/json\": \"{ \"json \": \"template \"}\"}'",
          "aws apigateway put-integration-response --rest-api-id 1234123412 --resource-id a1b2c3 --http-method GET --status-code 400 --selection-pattern 400 --response-parameters '{\"method.response.header.custom-header\": \"'\"'\"'custom-value'\"'\"'\"}'"
        ]
      },
      "put-method": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--authorization-type",
          "--authorizer-id",
          "--api-key-required",
          "--operation-name",
          "--request-parameters",
          "--request-models",
          "--request-validator-id",
          "--authorization-scopes",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway put-method --rest-api-id 1234123412 --resource-id a1b2c3 --http-method PUT --authorization-type \"NONE\" --no-api-key-required --request-parameters \"method.request.header.custom-header=false\""
        ]
      },
      "put-method-response": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--status-code",
          "--response-parameters",
          "--response-models",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway put-method-response --rest-api-id 1234123412 --resource-id a1b2c3 --http-method GET --status-code 400 --response-parameters \"method.response.header.custom-header=false\""
        ]
      },
      "put-rest-api": {
        "options": [
          "--rest-api-id",
          "--mode",
          "--fail-on-warnings",
          "--parameters",
          "--body",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway put-rest-api --rest-api-id 1234123412 --mode overwrite --body 'fileb:///path/to/API_Swagger_template.json'",
          "aws apigateway put-rest-api --rest-api-id 1234123412 --mode merge --body 'fileb:///path/to/API_Swagger_template.json'"
        ]
      },
      "reject-domain-name-access-association": {
        "options": [
          "--domain-name-access-association-arn",
          "--domain-name-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway reject-domain-name-access-association --domain-name-access-association-arn arn:aws:apigateway:us-west-2:012345678910:/domainnameaccessassociations/domainname/my.private.domain.tld/vpcesource/vpce-abcd1234efg --domain-name-arn arn:aws:apigateway:us-east-1:012345678910:/domainnames/my.private.domain.tld+abcd1234"
        ]
      },
      "tag-resource": {
        "options": [
          "--resource-arn",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "test-invoke-authorizer": {
        "options": [
          "--rest-api-id",
          "--authorizer-id",
          "--headers",
          "--multi-value-headers",
          "--path-with-query-string",
          "--body",
          "--stage-variables",
          "--additional-context",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway test-invoke-authorizer --rest-api-id 1234123412 --authorizer-id 5yid1t --headers Authorization='Value'"
        ]
      },
      "test-invoke-method": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--path-with-query-string",
          "--body",
          "--headers",
          "--multi-value-headers",
          "--client-certificate-id",
          "--stage-variables",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway test-invoke-method --rest-api-id 1234123412 --resource-id avl5sg8fw8 --http-method GET --path-with-query-string '/'",
          "aws apigateway test-invoke-method --rest-api-id 1234123412 --resource-id 3gapai --http-method GET --path-with-query-string '/pets/1'"
        ]
      },
      "untag-resource": {
        "options": [
          "--resource-arn",
          "--tag-keys",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-account": {
        "options": [
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-account --patch-operations op='replace',path='/cloudwatchRoleArn',value='arn:aws:iam::123412341234:role/APIGatewayToCloudWatchLogs'"
        ]
      },
      "update-api-key": {
        "options": [
          "--api-key",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-api-key --api-key sNvjQDMReA1eEQPNAW8r37XsU2rDD7fc7m2SiMnu --patch-operations op='replace',path='/name',value='newName'",
          "aws apigateway update-api-key --api-key sNvjQDMReA1eEQPNAW8r37XsU2rDD7fc7m2SiMnu --patch-operations op='replace',path='/enabled',value='false'"
        ]
      },
      "update-authorizer": {
        "options": [
          "--rest-api-id",
          "--authorizer-id",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-authorizer --rest-api-id 1234123412 --authorizer-id gfi4n3 --patch-operations op='replace',path='/name',value='testAuthorizer'",
          "aws apigateway update-authorizer --rest-api-id 1234123412 --authorizer-id gfi4n3 --patch-operations op='replace',path='/authorizerUri',value='arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:123412341234:function:newAuthorizer/invocations'"
        ]
      },
      "update-base-path-mapping": {
        "options": [
          "--domain-name",
          "--domain-name-id",
          "--base-path",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-base-path-mapping --domain-name api.domain.tld --base-path prod --patch-operations op='replace',path='/basePath',value='v1'"
        ]
      },
      "update-client-certificate": {
        "options": [
          "--client-certificate-id",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-client-certificate --client-certificate-id a1b2c3 --patch-operations op='replace',path='/description',value='My new description'"
        ]
      },
      "update-deployment": {
        "options": [
          "--rest-api-id",
          "--deployment-id",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-deployment --rest-api-id 1234123412 --deployment-id ztt4m2 --patch-operations op='replace',path='/description',value='newDescription'"
        ]
      },
      "update-documentation-part": {
        "options": [
          "--rest-api-id",
          "--documentation-part-id",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-documentation-version": {
        "options": [
          "--rest-api-id",
          "--documentation-version",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-domain-name": {
        "options": [
          "--domain-name",
          "--domain-name-id",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-domain-name --domain-name api.domain.tld --patch-operations op='replace',path='/certificateArn',value='arn:aws:acm:us-west-2:111122223333:certificate/CERTEXAMPLE123EXAMPLE'"
        ]
      },
      "update-gateway-response": {
        "options": [
          "--rest-api-id",
          "--response-type",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-integration": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-integration --rest-api-id a1b2c3d4e5 --resource-id a1b2c3 --http-method POST --patch-operations \"op='add',path='/requestTemplates/application~1json'\"",
          "aws apigateway update-integration --rest-api-id a1b2c3d4e5 --resource-id a1b2c3 --http-method POST --patch-operations \"op='replace',path='/requestTemplates/application~1json',value='{\"example\": \"json\"}'\"",
          "aws apigateway update-integration --rest-api-id a1b2c3d4e5 --resource-id a1b2c3 --http-method POST --patch-operations \"op='replace',path='requestTemplates/application~1json'\"",
          "aws apigateway update-integration --rest-api-id a1b2c3d4e5 --resource-id a1b2c3 --http-method POST --patch-operations \"op='remove',path='/requestTemplates/application~1json'\""
        ]
      },
      "update-integration-response": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--status-code",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-integration-response --rest-api-id 1234123412 --resource-id 3gapai --http-method GET --status-code 200 --patch-operations op='replace',path='/responseParameters/method.response.header.Access-Control-Allow-Origin',value='\"'\"'*'\"'\"'",
          "aws apigateway update-integration-response --rest-api-id 1234123412 --resource-id 3gapai --http-method GET --status-code 200 --patch-operations op='remove',path='/responseParameters/method.response.header.Access-Control-Allow-Origin'"
        ]
      },
      "update-method": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-method --rest-api-id 1234123412 --resource-id a1b2c3 --http-method GET --patch-operations op=\"replace\",path=\"/apiKeyRequired\",value=\"true\"",
          "aws apigateway update-method --rest-api-id 1234123412 --resource-id a1b2c3 --http-method GET --patch-operations op=\"replace\",path=\"/authorizationType\",value=\"AWS_IAM\"",
          "aws apigateway update-method --rest-api-id 1234123412 --resource-id a1b2c3 --http-method GET --patch-operations op=\"replace\",path=\"/authorizationType\",value=\"CUSTOM\" op=\"replace\",path=\"/authorizerId\",value=\"e4f5g6\""
        ]
      },
      "update-method-response": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--http-method",
          "--status-code",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-method-response --rest-api-id 1234123412 --resource-id a1b2c3 --http-method GET --status-code 200 --patch-operations op=\"add\",path=\"/responseParameters/method.response.header.custom-header\",value=\"false\"",
          "aws apigateway update-method-response --rest-api-id 1234123412 --resource-id a1b2c3 --http-method GET --status-code 200 --patch-operations op=\"remove\",path=\"/responseModels/application~1json\""
        ]
      },
      "update-model": {
        "options": [
          "--rest-api-id",
          "--model-name",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-model --rest-api-id 1234123412 --model-name 'Empty' --patch-operations op=replace,path=/description,value='New Description'",
          "aws apigateway update-model --rest-api-id 1234123412 --model-name 'Empty' --patch-operations op=replace,path=/schema,value='\"{ \"$schema \": \"http://json-schema.org/draft-04/schema# \", \"title \" : \"Empty Schema \", \"type \" : \"object \" }\"'"
        ]
      },
      "update-request-validator": {
        "options": [
          "--rest-api-id",
          "--request-validator-id",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-resource": {
        "options": [
          "--rest-api-id",
          "--resource-id",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-resource --rest-api-id 1234123412 --resource-id 1a2b3c --patch-operations op=replace,path=/parentId,value='3c2b1a'",
          "aws apigateway update-resource --rest-api-id 1234123412 --resource-id 1a2b3c --patch-operations op=replace,path=/pathPart,value=newresourcename"
        ]
      },
      "update-rest-api": {
        "options": [
          "--rest-api-id",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-rest-api --rest-api-id 1234123412 --patch-operations op=replace,path=/name,value='New Name'",
          "aws apigateway update-rest-api --rest-api-id 1234123412 --patch-operations op=replace,path=/description,value='New Description'"
        ]
      },
      "update-stage": {
        "options": [
          "--rest-api-id",
          "--stage-name",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-stage --rest-api-id 1234123412 --stage-name 'dev' --patch-operations op=replace,path=/~1resourceName/GET/logging/dataTrace,value=false",
          "aws apigateway update-stage --rest-api-id 1234123412 --stage-name 'dev' --patch-operations 'op=replace,path=/*/*/logging/dataTrace,value=true'"
        ]
      },
      "update-usage": {
        "options": [
          "--usage-plan-id",
          "--key-id",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-usage --usage-plan-id a1b2c3 --key-id 1NbjQzMReAkeEQPNAW8r3dXsU2rDD7fc7f2Sipnu --patch-operations op=\"replace\",path=\"/remaining\",value=\"50\""
        ]
      },
      "update-usage-plan": {
        "options": [
          "--usage-plan-id",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws apigateway update-usage-plan --usage-plan-id a1b2c3 --patch-operations op=\"replace\",path=\"/quota/period\",value=\"MONTH\"",
          "aws apigateway update-usage-plan --usage-plan-id a1b2c3 --patch-operations op=\"replace\",path=\"/quota/limit\",value=\"500\"",
          "aws apigateway update-usage-plan --usage-plan-id a1b2c3 --patch-operations op=\"replace\",path=\"/throttle/rateLimit\",value=\"10\"",
          "aws apigateway update-usage-plan --usage-plan-id a1b2c3 --patch-operations op=\"replace\",path=\"/throttle/burstLimit\",value=\"20\""
        ]
      },
      "update-vpc-link": {
        "options": [
          "--vpc-link-id",
          "--patch-operations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      }
    }
  }
};
