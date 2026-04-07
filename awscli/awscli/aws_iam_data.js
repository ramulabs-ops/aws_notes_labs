window.awsCliDataChunk = {
  "iam": {
    "label": "IAM",
    "actions": {
      "add-client-id-to-open-id-connect-provider": {
        "options": [
          "--open-id-connect-provider-arn",
          "--client-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam add-client-id-to-open-id-connect-provider --client-id my-application-ID --open-id-connect-provider-arn arn:aws:iam::123456789012:oidc-provider/server.example.com"
        ]
      },
      "add-role-to-instance-profile": {
        "options": [
          "--instance-profile-name",
          "--role-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam add-role-to-instance-profile --role-name S3Access --instance-profile-name Webserver"
        ]
      },
      "add-user-to-group": {
        "options": [
          "--group-name",
          "--user-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam add-user-to-group --user-name Bob --group-name Admins"
        ]
      },
      "attach-group-policy": {
        "options": [
          "--group-name",
          "--policy-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam attach-group-policy --policy-arn arn:aws:iam::aws:policy/ReadOnlyAccess --group-name Finance"
        ]
      },
      "attach-role-policy": {
        "options": [
          "--role-name",
          "--policy-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam attach-role-policy --policy-arn arn:aws:iam::aws:policy/ReadOnlyAccess --role-name ReadOnlyRole"
        ]
      },
      "attach-user-policy": {
        "options": [
          "--user-name",
          "--policy-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam attach-user-policy --policy-arn arn:aws:iam::aws:policy/AdministratorAccess --user-name Alice"
        ]
      },
      "change-password": {
        "options": [
          "--old-password",
          "--new-password",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam change-password --generate-cli-skeleton > change-password.json",
          "aws iam change-password --cli-input-json file://change-password.json"
        ]
      },
      "create-access-key": {
        "options": [
          "--user-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam create-access-key --user-name Bob"
        ]
      },
      "create-account-alias": {
        "options": [
          "--account-alias",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam create-account-alias --account-alias examplecorp"
        ]
      },
      "create-group": {
        "options": [
          "--path",
          "--group-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam create-group --group-name Admins"
        ]
      },
      "create-instance-profile": {
        "options": [
          "--instance-profile-name",
          "--path",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam create-instance-profile --instance-profile-name Webserver"
        ]
      },
      "create-login-profile": {
        "options": [
          "--user-name",
          "--password",
          "--password-reset-required",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam create-login-profile --generate-cli-skeleton > create-login-profile.json",
          "aws iam create-login-profile --cli-input-json file://create-login-profile.json"
        ]
      },
      "create-open-id-connect-provider": {
        "options": [
          "--url",
          "--client-id-list",
          "--thumbprint-list",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam create-open-id-connect-provider --generate-cli-skeleton > create-open-id-connect-provider.json",
          "aws iam create-open-id-connect-provider --cli-input-json file://create-open-id-connect-provider.json"
        ]
      },
      "create-policy": {
        "options": [
          "--policy-name",
          "--path",
          "--policy-document",
          "--description",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam create-policy --policy-name my-policy --policy-document file://policy.json",
          "aws iam create-policy --policy-name my-policy --policy-document file://policy.json --description \"This policy grants access to all Put, Get, and List actions for amzn-s3-demo-bucket\"",
          "aws iam create-policy --policy-name my-policy --policy-document file://policy.json --tags '{\"Key\": \"Department\", \"Value\": \"Accounting\"}' '{\"Key\": \"Location\", \"Value\": \"Seattle\"}'"
        ]
      },
      "create-policy-version": {
        "options": [
          "--policy-arn",
          "--policy-document",
          "--set-as-default",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam create-policy-version --policy-arn arn:aws:iam::123456789012:policy/MyPolicy --policy-document file://NewPolicyVersion.json --set-as-default"
        ]
      },
      "create-role": {
        "options": [
          "--path",
          "--role-name",
          "--assume-role-policy-document",
          "--description",
          "--max-session-duration",
          "--permissions-boundary",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam create-role --role-name Test-Role --assume-role-policy-document file://Test-Role-Trust-Policy.json",
          "aws iam create-role --role-name Test-Role --assume-role-policy-document file://Test-Role-Trust-Policy.json --max-session-duration 7200",
          "aws iam create-role --role-name Test-Role --assume-role-policy-document file://Test-Role-Trust-Policy.json --tags '{\"Key\": \"Department\", \"Value\": \"Accounting\"}' '{\"Key\": \"Location\", \"Value\": \"Seattle\"}'"
        ]
      },
      "create-saml-provider": {
        "options": [
          "--saml-metadata-document",
          "--name",
          "--tags",
          "--assertion-encryption-mode",
          "--add-private-key",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam create-saml-provider --saml-metadata-document file://SAMLMetaData.xml --name MySAMLProvider"
        ]
      },
      "create-service-linked-role": {
        "options": [
          "--aws-service-name",
          "--description",
          "--custom-suffix",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam create-service-linked-role --aws-service-name lex.amazonaws.com --description \"My service-linked role to support Lex\""
        ]
      },
      "create-service-specific-credential": {
        "options": [
          "--user-name",
          "--service-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam create-service-specific-credential --user-name sofia --service-name codecommit.amazonaws.com"
        ]
      },
      "create-user": {
        "options": [
          "--path",
          "--user-name",
          "--permissions-boundary",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam create-user --user-name Bob",
          "aws iam create-user --user-name Bob --path /division_abc/subdivision_xyz/",
          "aws iam create-user --user-name Bob --tags '{\"Key\": \"Department\", \"Value\": \"Accounting\"}' '{\"Key\": \"Location\", \"Value\": \"Seattle\"}'",
          "aws iam create-user --user-name Bob --permissions-boundary arn:aws:iam::aws:policy/AmazonS3FullAccess"
        ]
      },
      "create-virtual-mfa-device": {
        "options": [
          "--path",
          "--virtual-mfa-device-name",
          "--tags",
          "--outfile",
          "--bootstrap-method"
        ],
        "examples": [
          "aws iam create-virtual-mfa-device --virtual-mfa-device-name BobsMFADevice --outfile C:/QRCode.png --bootstrap-method QRCodePNG"
        ]
      },
      "deactivate-mfa-device": {
        "options": [
          "--user-name",
          "--serial-number",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam deactivate-mfa-device --user-name Bob --serial-number arn:aws:iam::210987654321:mfa/BobsMFADevice"
        ]
      },
      "delete-access-key": {
        "options": [
          "--user-name",
          "--access-key-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-access-key --access-key-id AKIDPMS9RO4H3FEXAMPLE --user-name Bob"
        ]
      },
      "delete-account-alias": {
        "options": [
          "--account-alias",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-account-alias --account-alias mycompany"
        ]
      },
      "delete-account-password-policy": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-account-password-policy"
        ]
      },
      "delete-group": {
        "options": [
          "--group-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-group --group-name MyTestGroup"
        ]
      },
      "delete-group-policy": {
        "options": [
          "--group-name",
          "--policy-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-group-policy --group-name Admins --policy-name ExamplePolicy"
        ]
      },
      "delete-instance-profile": {
        "options": [
          "--instance-profile-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-instance-profile --instance-profile-name ExampleInstanceProfile"
        ]
      },
      "delete-login-profile": {
        "options": [
          "--user-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-login-profile --user-name Bob"
        ]
      },
      "delete-open-id-connect-provider": {
        "options": [
          "--open-id-connect-provider-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-open-id-connect-provider --open-id-connect-provider-arn arn:aws:iam::123456789012:oidc-provider/example.oidcprovider.com"
        ]
      },
      "delete-policy": {
        "options": [
          "--policy-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-policy --policy-arn arn:aws:iam::123456789012:policy/MySamplePolicy"
        ]
      },
      "delete-policy-version": {
        "options": [
          "--policy-arn",
          "--version-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-policy-version --policy-arn arn:aws:iam::123456789012:policy/MyPolicy --version-id v2"
        ]
      },
      "delete-role": {
        "options": [
          "--role-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-role --role-name Test-Role"
        ]
      },
      "delete-role-permissions-boundary": {
        "options": [
          "--role-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-role-permissions-boundary --role-name lambda-application-role"
        ]
      },
      "delete-role-policy": {
        "options": [
          "--role-name",
          "--policy-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-role-policy --role-name Test-Role --policy-name ExamplePolicy"
        ]
      },
      "delete-saml-provider": {
        "options": [
          "--saml-provider-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-saml-provider --saml-provider-arn arn:aws:iam::123456789012:saml-provider/SAMLADFSProvider"
        ]
      },
      "delete-server-certificate": {
        "options": [
          "--server-certificate-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-server-certificate --server-certificate-name myUpdatedServerCertificate"
        ]
      },
      "delete-service-linked-role": {
        "options": [
          "--role-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-service-linked-role --role-name AWSServiceRoleForLexBots"
        ]
      },
      "delete-service-specific-credential": {
        "options": [
          "--user-name",
          "--service-specific-credential-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-service-specific-credential --service-specific-credential-id ACCAEXAMPLE123EXAMPLE",
          "aws iam delete-service-specific-credential --user-name sofia --service-specific-credential-id ACCAEXAMPLE123EXAMPLE"
        ]
      },
      "delete-signing-certificate": {
        "options": [
          "--user-name",
          "--certificate-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-signing-certificate --user-name Bob --certificate-id TA7SMP42TDN5Z26OBPJE7EXAMPLE"
        ]
      },
      "delete-ssh-public-key": {
        "options": [
          "--user-name",
          "--ssh-public-key-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-ssh-public-key --user-name sofia --ssh-public-key-id APKA123456789EXAMPLE"
        ]
      },
      "delete-user": {
        "options": [
          "--user-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-user --user-name Bob"
        ]
      },
      "delete-user-permissions-boundary": {
        "options": [
          "--user-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-user-permissions-boundary --user-name intern"
        ]
      },
      "delete-user-policy": {
        "options": [
          "--user-name",
          "--policy-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-user-policy --user-name Bob --policy-name ExamplePolicy"
        ]
      },
      "delete-virtual-mfa-device": {
        "options": [
          "--serial-number",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam delete-virtual-mfa-device --serial-number arn:aws:iam::123456789012:mfa/MFATest"
        ]
      },
      "detach-group-policy": {
        "options": [
          "--group-name",
          "--policy-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam detach-group-policy --group-name Testers --policy-arn arn:aws:iam::123456789012:policy/TesterAccessPolicy"
        ]
      },
      "detach-role-policy": {
        "options": [
          "--role-name",
          "--policy-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam detach-role-policy --role-name FedTesterRole --policy-arn arn:aws:iam::123456789012:policy/FederatedTesterAccessPolicy"
        ]
      },
      "detach-user-policy": {
        "options": [
          "--user-name",
          "--policy-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam detach-user-policy --user-name Bob --policy-arn arn:aws:iam::123456789012:policy/TesterPolicy"
        ]
      },
      "disable-organizations-root-credentials-management": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam disable-organizations-root-credentials-management"
        ]
      },
      "disable-organizations-root-sessions": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam disable-organizations-root-sessions"
        ]
      },
      "enable-mfa-device": {
        "options": [
          "--user-name",
          "--serial-number",
          "--authentication-code1",
          "--authentication-code2",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam enable-mfa-device --user-name Bob --serial-number arn:aws:iam::210987654321:mfa/BobsMFADevice --authentication-code1 123456 --authentication-code2 789012"
        ]
      },
      "enable-organizations-root-credentials-management": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam enable-organizations-root-credentials-management"
        ]
      },
      "enable-organizations-root-sessions": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam enable-organizations-root-sessions"
        ]
      },
      "generate-credential-report": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam generate-credential-report"
        ]
      },
      "generate-organizations-access-report": {
        "options": [
          "--entity-path",
          "--organizations-policy-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam generate-organizations-access-report --entity-path o-4fxmplt198/r-c3xb",
          "aws iam generate-organizations-access-report --entity-path o-4fxmplt198/r-c3xb/123456789012",
          "aws iam generate-organizations-access-report --entity-path o-4fxmplt198/r-c3xb/ou-c3xb-lmu7j2yg/234567890123"
        ]
      },
      "generate-service-last-accessed-details": {
        "options": [
          "--arn",
          "--granularity",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam generate-service-last-accessed-details --arn arn:aws:iam::123456789012:policy/intern-boundary",
          "aws iam generate-service-last-accessed-details --arn arn:aws:iam::aws:policy/AdministratorAccess"
        ]
      },
      "get-access-key-last-used": {
        "options": [
          "--access-key-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-access-key-last-used --access-key-id ABCDEXAMPLE"
        ]
      },
      "get-account-authorization-details": {
        "options": [
          "--filter",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-account-authorization-details"
        ]
      },
      "get-account-password-policy": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-account-password-policy"
        ]
      },
      "get-account-summary": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-account-summary"
        ]
      },
      "get-context-keys-for-custom-policy": {
        "options": [
          "--policy-input-list",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-context-keys-for-custom-policy --policy-input-list '{\"Version\":\"2012-10-17\",\"Statement\":{\"Effect\":\"Allow\",\"Action\":\"dynamodb:*\",\"Resource\":\"arn:aws:dynamodb:us-west-2:123456789012:table/${aws:username}\",\"Condition\":{\"DateGreaterThan\":{\"aws:CurrentTime\":\"2015-08-16T12:00:00Z\"}}}}'",
          "aws iam get-context-keys-for-custom-policy --policy-input-list file://policyfile.json"
        ]
      },
      "get-context-keys-for-principal-policy": {
        "options": [
          "--policy-source-arn",
          "--policy-input-list",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-context-keys-for-principal-policy --policy-source-arn arn:aws:iam::123456789012:user/saanvi"
        ]
      },
      "get-credential-report": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-credential-report"
        ]
      },
      "get-group": {
        "options": [
          "--group-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-group --group-name Admins"
        ]
      },
      "get-group-policy": {
        "options": [
          "--group-name",
          "--policy-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-group-policy --group-name Test-Group --policy-name S3-ReadOnly-Policy"
        ]
      },
      "get-instance-profile": {
        "options": [
          "--instance-profile-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-instance-profile --instance-profile-name ExampleInstanceProfile"
        ]
      },
      "get-login-profile": {
        "options": [
          "--user-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-login-profile --user-name Bob"
        ]
      },
      "get-mfa-device": {
        "options": [
          "--serial-number",
          "--user-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-mfa-device --serial-number arn:aws:iam::123456789012:u2f/user/alice/fidokeyname-EXAMPLEBN5FHTECLFG7EXAMPLE"
        ]
      },
      "get-open-id-connect-provider": {
        "options": [
          "--open-id-connect-provider-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-open-id-connect-provider --open-id-connect-provider-arn arn:aws:iam::123456789012:oidc-provider/server.example.com"
        ]
      },
      "get-organizations-access-report": {
        "options": [
          "--job-id",
          "--max-items",
          "--marker",
          "--sort-key",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-organizations-access-report --job-id a8b6c06f-aaa4-8xmp-28bc-81da71836359"
        ]
      },
      "get-policy": {
        "options": [
          "--policy-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-policy --policy-arn arn:aws:iam::123456789012:policy/MySamplePolicy"
        ]
      },
      "get-policy-version": {
        "options": [
          "--policy-arn",
          "--version-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-policy-version --policy-arn arn:aws:iam::123456789012:policy/MyPolicy --version-id v2"
        ]
      },
      "get-role": {
        "options": [
          "--role-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-role --role-name Test-Role"
        ]
      },
      "get-role-policy": {
        "options": [
          "--role-name",
          "--policy-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-role-policy --role-name Test-Role --policy-name ExamplePolicy"
        ]
      },
      "get-saml-provider": {
        "options": [
          "--saml-provider-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-saml-provider --saml-provider-arn arn:aws:iam::123456789012:saml-provider/SAMLADFS"
        ]
      },
      "get-server-certificate": {
        "options": [
          "--server-certificate-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-server-certificate --server-certificate-name myUpdatedServerCertificate"
        ]
      },
      "get-service-last-accessed-details": {
        "options": [
          "--job-id",
          "--max-items",
          "--marker",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-service-last-accessed-details --job-id 2eb6c2b8-7b4c-3xmp-3c13-03b72c8cdfdc"
        ]
      },
      "get-service-last-accessed-details-with-entities": {
        "options": [
          "--job-id",
          "--service-namespace",
          "--max-items",
          "--marker",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-service-last-accessed-details-with-entities --job-id 78b6c2ba-d09e-6xmp-7039-ecde30b26916 --service-namespace lambda"
        ]
      },
      "get-service-linked-role-deletion-status": {
        "options": [
          "--deletion-task-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-service-linked-role-deletion-status --deletion-task-id task/aws-service-role/lex.amazonaws.com/AWSServiceRoleForLexBots/1a2b3c4d-1234-abcd-7890-abcdeEXAMPLE"
        ]
      },
      "get-ssh-public-key": {
        "options": [
          "--user-name",
          "--ssh-public-key-id",
          "--encoding",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-ssh-public-key --user-name sofia --ssh-public-key-id APKA123456789EXAMPLE --encoding SSH",
          "aws iam get-ssh-public-key --user-name sofia --ssh-public-key-id APKA123456789EXAMPLE --encoding PEM"
        ]
      },
      "get-user": {
        "options": [
          "--user-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-user --user-name Paulo"
        ]
      },
      "get-user-policy": {
        "options": [
          "--user-name",
          "--policy-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam get-user-policy --user-name Bob --policy-name ExamplePolicy"
        ]
      },
      "help": {
        "options": [],
        "examples": []
      },
      "list-access-keys": {
        "options": [
          "--user-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-access-keys --user-name Bob"
        ]
      },
      "list-account-aliases": {
        "options": [
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-account-aliases"
        ]
      },
      "list-attached-group-policies": {
        "options": [
          "--group-name",
          "--path-prefix",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-attached-group-policies --group-name Admins"
        ]
      },
      "list-attached-role-policies": {
        "options": [
          "--role-name",
          "--path-prefix",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-attached-role-policies --role-name SecurityAuditRole"
        ]
      },
      "list-attached-user-policies": {
        "options": [
          "--user-name",
          "--path-prefix",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-attached-user-policies --user-name Bob"
        ]
      },
      "list-entities-for-policy": {
        "options": [
          "--policy-arn",
          "--entity-filter",
          "--path-prefix",
          "--policy-usage-filter",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-entities-for-policy --policy-arn arn:aws:iam::123456789012:policy/TestPolicy"
        ]
      },
      "list-group-policies": {
        "options": [
          "--group-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-group-policies --group-name Admins"
        ]
      },
      "list-groups": {
        "options": [
          "--path-prefix",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-groups"
        ]
      },
      "list-groups-for-user": {
        "options": [
          "--user-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-groups-for-user --user-name Bob"
        ]
      },
      "list-instance-profile-tags": {
        "options": [
          "--instance-profile-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-instance-profile-tags --instance-profile-name deployment-role"
        ]
      },
      "list-instance-profiles": {
        "options": [
          "--path-prefix",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-instance-profiles"
        ]
      },
      "list-instance-profiles-for-role": {
        "options": [
          "--role-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-instance-profiles-for-role --role-name Test-Role"
        ]
      },
      "list-mfa-device-tags": {
        "options": [
          "--serial-number",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-mfa-device-tags --serial-number arn:aws:iam::123456789012:mfa/alice"
        ]
      },
      "list-mfa-devices": {
        "options": [
          "--user-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-mfa-devices --user-name Bob"
        ]
      },
      "list-open-id-connect-provider-tags": {
        "options": [
          "--open-id-connect-provider-arn",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-open-id-connect-provider-tags --open-id-connect-provider-arn arn:aws:iam::123456789012:oidc-provider/server.example.com"
        ]
      },
      "list-open-id-connect-providers": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-open-id-connect-providers"
        ]
      },
      "list-organizations-features": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-organizations-features"
        ]
      },
      "list-policies": {
        "options": [
          "--scope",
          "--only-attached",
          "--path-prefix",
          "--policy-usage-filter",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-policies --max-items 3"
        ]
      },
      "list-policies-granting-service-access": {
        "options": [
          "--marker",
          "--arn",
          "--service-namespaces",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-policies-granting-service-access --arn arn:aws:iam::123456789012:user/sofia --service-namespaces codecommit"
        ]
      },
      "list-policy-tags": {
        "options": [
          "--policy-arn",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-policy-tags --policy-arn arn:aws:iam::123456789012:policy/billing-access"
        ]
      },
      "list-policy-versions": {
        "options": [
          "--policy-arn",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-policy-versions --policy-arn arn:aws:iam::123456789012:policy/MySamplePolicy"
        ]
      },
      "list-role-policies": {
        "options": [
          "--role-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-role-policies --role-name Test-Role"
        ]
      },
      "list-role-tags": {
        "options": [
          "--role-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-role-tags --role-name production-role"
        ]
      },
      "list-roles": {
        "options": [
          "--path-prefix",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-roles"
        ]
      },
      "list-saml-provider-tags": {
        "options": [
          "--saml-provider-arn",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-saml-provider-tags --saml-provider-arn arn:aws:iam::123456789012:saml-provider/ADFS"
        ]
      },
      "list-saml-providers": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-saml-providers"
        ]
      },
      "list-server-certificate-tags": {
        "options": [
          "--server-certificate-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-server-certificate-tags --server-certificate-name ExampleCertificate"
        ]
      },
      "list-server-certificates": {
        "options": [
          "--path-prefix",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-server-certificates"
        ]
      },
      "list-service-specific-credentials": {
        "options": [
          "--user-name",
          "--service-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-service-specific-credentials --user-name developer --service-name codecommit.amazonaws.com"
        ]
      },
      "list-signing-certificates": {
        "options": [
          "--user-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-signing-certificates --user-name Bob"
        ]
      },
      "list-ssh-public-keys": {
        "options": [
          "--user-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-ssh-public-keys --user-name sofia"
        ]
      },
      "list-user-policies": {
        "options": [
          "--user-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-user-policies --user-name Bob"
        ]
      },
      "list-user-tags": {
        "options": [
          "--user-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-user-tags --user-name alice"
        ]
      },
      "list-users": {
        "options": [
          "--path-prefix",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-users"
        ]
      },
      "list-virtual-mfa-devices": {
        "options": [
          "--assignment-status",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam list-virtual-mfa-devices"
        ]
      },
      "put-group-policy": {
        "options": [
          "--group-name",
          "--policy-name",
          "--policy-document",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam put-group-policy --group-name Admins --policy-document file://AdminPolicy.json --policy-name AdminRoot"
        ]
      },
      "put-role-permissions-boundary": {
        "options": [
          "--role-name",
          "--permissions-boundary",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam put-role-permissions-boundary --permissions-boundary arn:aws:iam::123456789012:policy/intern-boundary --role-name lambda-application-role",
          "aws iam put-role-permissions-boundary --permissions-boundary arn:aws:iam::aws:policy/PowerUserAccess --role-name x-account-admin"
        ]
      },
      "put-role-policy": {
        "options": [
          "--role-name",
          "--policy-name",
          "--policy-document",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam put-role-policy --role-name Test-Role --policy-name ExamplePolicy --policy-document file://AdminPolicy.json"
        ]
      },
      "put-user-permissions-boundary": {
        "options": [
          "--user-name",
          "--permissions-boundary",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam put-user-permissions-boundary --permissions-boundary arn:aws:iam::123456789012:policy/intern-boundary --user-name intern",
          "aws iam put-user-permissions-boundary --permissions-boundary arn:aws:iam::aws:policy/PowerUserAccess --user-name developer"
        ]
      },
      "put-user-policy": {
        "options": [
          "--user-name",
          "--policy-name",
          "--policy-document",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam put-user-policy --user-name Bob --policy-name ExamplePolicy --policy-document file://AdminPolicy.json"
        ]
      },
      "remove-client-id-from-open-id-connect-provider": {
        "options": [
          "--open-id-connect-provider-arn",
          "--client-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam remove-client-id-from-open-id-connect-provider --client-id My-TestApp-3 --open-id-connect-provider-arn arn:aws:iam::123456789012:oidc-provider/example.oidcprovider.com"
        ]
      },
      "remove-role-from-instance-profile": {
        "options": [
          "--instance-profile-name",
          "--role-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam remove-role-from-instance-profile --instance-profile-name ExampleInstanceProfile --role-name Test-Role"
        ]
      },
      "remove-user-from-group": {
        "options": [
          "--group-name",
          "--user-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam remove-user-from-group --user-name Bob --group-name Admins"
        ]
      },
      "reset-service-specific-credential": {
        "options": [
          "--user-name",
          "--service-specific-credential-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam reset-service-specific-credential --service-specific-credential-id ACCAEXAMPLE123EXAMPLE",
          "aws iam reset-service-specific-credential --user-name sofia --service-specific-credential-id ACCAEXAMPLE123EXAMPLE"
        ]
      },
      "resync-mfa-device": {
        "options": [
          "--user-name",
          "--serial-number",
          "--authentication-code1",
          "--authentication-code2",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam resync-mfa-device --user-name Bob --serial-number arn:aws:iam::210987654321:mfa/BobsMFADevice --authentication-code1 123456 --authentication-code2 987654"
        ]
      },
      "set-default-policy-version": {
        "options": [
          "--policy-arn",
          "--version-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam set-default-policy-version --policy-arn arn:aws:iam::123456789012:policy/MyPolicy --version-id v2"
        ]
      },
      "set-security-token-service-preferences": {
        "options": [
          "--global-endpoint-token-version",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam set-security-token-service-preferences --global-endpoint-token-version v2Token"
        ]
      },
      "simulate-custom-policy": {
        "options": [
          "--policy-input-list",
          "--permissions-boundary-policy-input-list",
          "--action-names",
          "--resource-arns",
          "--resource-policy",
          "--resource-owner",
          "--caller-arn",
          "--context-entries",
          "--resource-handling-option",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam simulate-custom-policy --policy-input-list '{\"Version\":\"2012-10-17\",\"Statement\":{\"Effect\":\"Allow\",\"Action\":\"dynamodb:*\",\"Resource\":\"*\",\"Condition\":{\"DateGreaterThan\":{\"aws:CurrentTime\":\"2018-08-16T12:00:00Z\"}}}}' --action-names dynamodb:CreateBackup --context-entries \"ContextKeyName='aws:CurrentTime',ContextKeyValues='2019-04-25T11:00:00Z',ContextKeyType=date\"",
          "aws iam simulate-custom-policy --policy-input-list '{\"Version\":\"2012-10-17\",\"Statement\":{\"Effect\":\"Allow\",\"Action\":\"dynamodb:*\",\"Resource\":\"*\",\"Condition\":{\"DateGreaterThan\":{\"aws:CurrentTime\":\"2018-08-16T12:00:00Z\"}}}}' --action-names dynamodb:CreateBackup --context-entries \"ContextKeyName='aws:CurrentTime',ContextKeyValues='2014-04-25T11:00:00Z',ContextKeyType=date\""
        ]
      },
      "simulate-principal-policy": {
        "options": [
          "--policy-source-arn",
          "--policy-input-list",
          "--permissions-boundary-policy-input-list",
          "--action-names",
          "--resource-arns",
          "--resource-policy",
          "--resource-owner",
          "--caller-arn",
          "--context-entries",
          "--resource-handling-option",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam simulate-principal-policy --policy-source-arn arn:aws:iam::123456789012:user/alejandro --action-names codecommit:ListRepositories",
          "aws iam simulate-principal-policy --policy-source-arn arn:aws:iam::123456789012:user/alejandro --action-names dynamodb:CreateBackup --context-entries \"ContextKeyName='aws:CurrentTime',ContextKeyValues='2018-04-25T11:00:00Z',ContextKeyType=date\""
        ]
      },
      "tag-instance-profile": {
        "options": [
          "--instance-profile-name",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam tag-instance-profile --instance-profile-name deployment-role --tags '[{\"Key\": \"Department\", \"Value\": \"Accounting\"}]'"
        ]
      },
      "tag-mfa-device": {
        "options": [
          "--serial-number",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam tag-mfa-device --serial-number arn:aws:iam::123456789012:mfa/alice --tags '[{\"Key\": \"Department\", \"Value\": \"Accounting\"}]'"
        ]
      },
      "tag-open-id-connect-provider": {
        "options": [
          "--open-id-connect-provider-arn",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam tag-open-id-connect-provider --open-id-connect-provider-arn arn:aws:iam::123456789012:oidc-provider/server.example.com --tags '[{\"Key\": \"Department\", \"Value\": \"Accounting\"}]'"
        ]
      },
      "tag-policy": {
        "options": [
          "--policy-arn",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam tag-policy --policy-arn arn:aws:iam::123456789012:policy/billing-access --tags '[{\"Key\": \"Department\", \"Value\": \"Accounting\"}]'"
        ]
      },
      "tag-role": {
        "options": [
          "--role-name",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam tag-role --role-name my-role --tags '{\"Key\": \"Department\", \"Value\": \"Accounting\"}'"
        ]
      },
      "tag-saml-provider": {
        "options": [
          "--saml-provider-arn",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam tag-saml-provider --saml-provider-arn arn:aws:iam::123456789012:saml-provider/ADFS --tags '[{\"Key\": \"Department\", \"Value\": \"Accounting\"}]'"
        ]
      },
      "tag-server-certificate": {
        "options": [
          "--server-certificate-name",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam tag-server-certificate --server-certificate-name ExampleCertificate --tags '[{\"Key\": \"Department\", \"Value\": \"Accounting\"}]'"
        ]
      },
      "tag-user": {
        "options": [
          "--user-name",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam tag-user --user-name alice --tags '{\"Key\": \"Department\", \"Value\": \"Accounting\"}'"
        ]
      },
      "untag-instance-profile": {
        "options": [
          "--instance-profile-name",
          "--tag-keys",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam untag-instance-profile --instance-profile-name deployment-role --tag-keys Department"
        ]
      },
      "untag-mfa-device": {
        "options": [
          "--serial-number",
          "--tag-keys",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam untag-mfa-device --serial-number arn:aws:iam::123456789012:mfa/alice --tag-keys Department"
        ]
      },
      "untag-open-id-connect-provider": {
        "options": [
          "--open-id-connect-provider-arn",
          "--tag-keys",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam untag-open-id-connect-provider --open-id-connect-provider-arn arn:aws:iam::123456789012:oidc-provider/server.example.com --tag-keys Department"
        ]
      },
      "untag-policy": {
        "options": [
          "--policy-arn",
          "--tag-keys",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam untag-policy --policy-arn arn:aws:iam::452925170507:policy/billing-access --tag-keys Department"
        ]
      },
      "untag-role": {
        "options": [
          "--role-name",
          "--tag-keys",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam untag-role --role-name my-role --tag-keys Department"
        ]
      },
      "untag-saml-provider": {
        "options": [
          "--saml-provider-arn",
          "--tag-keys",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam untag-saml-provider --saml-provider-arn arn:aws:iam::123456789012:saml-provider/ADFS --tag-keys Department"
        ]
      },
      "untag-server-certificate": {
        "options": [
          "--server-certificate-name",
          "--tag-keys",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam untag-server-certificate --server-certificate-name ExampleCertificate --tag-keys Department"
        ]
      },
      "untag-user": {
        "options": [
          "--user-name",
          "--tag-keys",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam untag-user --user-name alice --tag-keys Department"
        ]
      },
      "update-access-key": {
        "options": [
          "--user-name",
          "--access-key-id",
          "--status",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam update-access-key --access-key-id AKIAIOSFODNN7EXAMPLE --status Inactive --user-name Bob"
        ]
      },
      "update-account-password-policy": {
        "options": [
          "--minimum-password-length",
          "--require-symbols",
          "--require-numbers",
          "--require-uppercase-characters",
          "--require-lowercase-characters",
          "--allow-users-to-change-password",
          "--max-password-age",
          "--password-reuse-prevention",
          "--hard-expiry",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam update-account-password-policy --minimum-password-length 8 --require-numbers"
        ]
      },
      "update-assume-role-policy": {
        "options": [
          "--role-name",
          "--policy-document",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam update-assume-role-policy --role-name Test-Role --policy-document file://Test-Role-Trust-Policy.json"
        ]
      },
      "update-group": {
        "options": [
          "--group-name",
          "--new-path",
          "--new-group-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam update-group --group-name Test --new-group-name Test-1"
        ]
      },
      "update-login-profile": {
        "options": [
          "--user-name",
          "--password",
          "--password-reset-required",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam update-login-profile --user-name Bob --password <password>"
        ]
      },
      "update-open-id-connect-provider-thumbprint": {
        "options": [
          "--open-id-connect-provider-arn",
          "--thumbprint-list",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam update-open-id-connect-provider-thumbprint --open-id-connect-provider-arn arn:aws:iam::123456789012:oidc-provider/example.oidcprovider.com --thumbprint-list 7359755EXAMPLEabc3060bce3EXAMPLEec4542a3"
        ]
      },
      "update-role": {
        "options": [
          "--role-name",
          "--description",
          "--max-session-duration",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam update-role --role-name production-role --description 'Main production role' --max-session-duration 43200"
        ]
      },
      "update-role-description": {
        "options": [
          "--role-name",
          "--description",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam update-role-description --role-name production-role --description 'Main production role'"
        ]
      },
      "update-saml-provider": {
        "options": [
          "--saml-metadata-document",
          "--saml-provider-arn",
          "--assertion-encryption-mode",
          "--add-private-key",
          "--remove-private-key",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam update-saml-provider --saml-metadata-document file://SAMLMetaData.xml --saml-provider-arn arn:aws:iam::123456789012:saml-provider/SAMLADFS"
        ]
      },
      "update-server-certificate": {
        "options": [
          "--server-certificate-name",
          "--new-path",
          "--new-server-certificate-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-service-specific-credential": {
        "options": [
          "--user-name",
          "--service-specific-credential-id",
          "--status",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam update-service-specific-credential --service-specific-credential-id ACCAEXAMPLE123EXAMPLE --status Inactive",
          "aws iam update-service-specific-credential --user-name sofia --service-specific-credential-id ACCAEXAMPLE123EXAMPLE --status Inactive"
        ]
      },
      "update-signing-certificate": {
        "options": [
          "--user-name",
          "--certificate-id",
          "--status",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam update-signing-certificate --certificate-id TA7SMP42TDN5Z26OBPJE7EXAMPLE --status Inactive --user-name Bob"
        ]
      },
      "update-ssh-public-key": {
        "options": [
          "--user-name",
          "--ssh-public-key-id",
          "--status",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam update-ssh-public-key --user-name sofia --ssh-public-key-id APKA1234567890EXAMPLE --status Inactive"
        ]
      },
      "update-user": {
        "options": [
          "--user-name",
          "--new-path",
          "--new-user-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam update-user --user-name Bob --new-user-name Robert"
        ]
      },
      "upload-server-certificate": {
        "options": [
          "--path",
          "--server-certificate-name",
          "--certificate-body",
          "--private-key",
          "--certificate-chain",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam upload-server-certificate --server-certificate-name myServerCertificate --certificate-body file://public_key_cert_file.pem --private-key file://my_private_key.pem --certificate-chain file://my_certificate_chain_file.pem"
        ]
      },
      "upload-signing-certificate": {
        "options": [
          "--user-name",
          "--certificate-body",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam upload-signing-certificate --user-name Bob --certificate-body file://certificate.pem"
        ]
      },
      "upload-ssh-public-key": {
        "options": [
          "--user-name",
          "--ssh-public-key-body",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws iam upload-ssh-public-key --user-name sofia --ssh-public-key-body file://sshkey.pub"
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
