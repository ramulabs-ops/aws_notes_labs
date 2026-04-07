window.awsCliDataChunk = {
  "eks": {
    "label": "Eks",
    "actions": {
      "associate-access-policy": {
        "options": [
          "--cluster-name",
          "--principal-arn",
          "--policy-arn",
          "--access-scope",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "associate-encryption-config": {
        "options": [
          "--cluster-name",
          "--encryption-config",
          "--client-request-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks associate-encryption-config --cluster-name my-eks-cluster --encryption-config '[{\"resources\":[\"secrets\"],\"provider\":{\"keyArn\":\"arn:aws:kms:region-code:account:key/key\"}}]'"
        ]
      },
      "associate-identity-provider-config": {
        "options": [
          "--cluster-name",
          "--oidc",
          "--tags",
          "--client-request-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks associate-identity-provider-config --cluster-name my-eks-cluster --oidc 'identityProviderConfigName=my-identity-provider,issuerUrl=https://oidc.eks.us-east-2.amazonaws.com/id/38D6A4619A0A69E342B113ED7F1A7652,clientId=kubernetes,usernameClaim=email,usernamePrefix=my-username-prefix,groupsClaim=my-claim,groupsPrefix=my-groups-prefix,requiredClaims={Claim1=value1,Claim2=value2}' --tags env=dev"
        ]
      },
      "create-access-entry": {
        "options": [
          "--cluster-name",
          "--principal-arn",
          "--kubernetes-groups",
          "--tags",
          "--client-request-token",
          "--username",
          "--type",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-addon": {
        "options": [
          "--cluster-name",
          "--addon-name",
          "--addon-version",
          "--service-account-role-arn",
          "--resolve-conflicts",
          "--client-request-token",
          "--tags",
          "--configuration-values",
          "--pod-identity-associations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks create-addon --cluster-name my-eks-cluster --addon-name my-eks-addon --service-account-role-arn arn:aws:iam::111122223333:role/role-name",
          "aws eks create-addon --cluster-name my-eks-cluster --addon-name my-eks-addon --service-account-role-arn arn:aws:iam::111122223333:role/role-name --addon-version v1.16.4-eksbuild.2",
          "aws eks create-addon --cluster-name my-eks-cluster --addon-name my-eks-addon --service-account-role-arn arn:aws:iam::111122223333:role/role-name --addon-version v1.16.4-eksbuild.2 --configuration-values '{\"resources\":{\"limits\":{\"cpu\":\"100m\"}}}' --resolve-conflicts OVERWRITE",
          "aws eks create-addon --cluster-name my-eks-cluster --addon-name my-eks-addon --service-account-role-arn arn:aws:iam::111122223333:role/role-name --addon-version v1.16.4-eksbuild.2 --configuration-values 'file://configuration-values.json' --resolve-conflicts OVERWRITE --tags '{\"eks-addon-key-1\": \"value-1\" , \"eks-addon-key-2\": \"value-2\"}'",
          "aws eks create-addon --cluster-name my-eks-cluster --addon-name my-eks-addon --service-account-role-arn arn:aws:iam::111122223333:role/role-name --addon-version v1.16.4-eksbuild.2 --configuration-values 'file://configuration-values.yaml' --resolve-conflicts OVERWRITE --tags '{\"eks-addon-key-1\": \"value-1\" , \"eks-addon-key-2\": \"value-2\"}'"
        ]
      },
      "create-cluster": {
        "options": [
          "--name",
          "--role-arn",
          "--resources-vpc-config",
          "--kubernetes-network-config",
          "--logging",
          "--client-request-token",
          "--tags",
          "--encryption-config",
          "--outpost-config",
          "--access-config",
          "--bootstrap-self-managed-addons",
          "--upgrade-policy",
          "--zonal-shift-config",
          "--remote-network-config",
          "--compute-config",
          "--storage-config",
          "--kubernetes-version",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks create-cluster --name prod --role-arn arn:aws:iam::012345678910:role/eks-service-role-AWSServiceRoleForAmazonEKS-J7ONKE3BQ4PI --resources-vpc-config subnetIds=subnet-6782e71e,subnet-e7e761ac,securityGroupIds=sg-6979fe18",
          "aws eks create-cluster --name example --kubernetes-version 1.12 --role-arn arn:aws:iam::012345678910:role/example-cluster-ServiceRole-1XWBQWYSFRE2Q --resources-vpc-config subnetIds=subnet-0a188dccd2f9a632f,subnet-09290d93da4278664,subnet-0f21dd86e0e91134a,subnet-0173dead68481a583,subnet-051f70a57ed6fcab6,subnet-01322339c5c7de9b4,securityGroupIds=sg-0c5b580845a031c10,endpointPublicAccess=false,endpointPrivateAccess=true --logging '{\"clusterLogging\":[{\"types\":[\"api\",\"audit\",\"authenticator\",\"controllerManager\",\"scheduler\"],\"enabled\":true}]}'"
        ]
      },
      "create-eks-anywhere-subscription": {
        "options": [
          "--name",
          "--term",
          "--license-quantity",
          "--license-type",
          "--auto-renew",
          "--client-request-token",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-fargate-profile": {
        "options": [
          "--fargate-profile-name",
          "--cluster-name",
          "--pod-execution-role-arn",
          "--subnets",
          "--selectors",
          "--client-request-token",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks create-fargate-profile --cluster-name my-eks-cluster --pod-execution-role-arn arn:aws:iam::111122223333:role/role-name --fargate-profile-name my-fargate-profile --selectors '[{\"namespace\": \"default\"}]'",
          "aws eks create-fargate-profile --cluster-name my-eks-cluster --pod-execution-role-arn arn:aws:iam::111122223333:role/role-name --fargate-profile-name my-fargate-profile --selectors '[{\"namespace\": \"default\", \"labels\": {\"labelname1\": \"labelvalue1\"}}]'",
          "aws eks create-fargate-profile --cluster-name my-eks-cluster --pod-execution-role-arn arn:aws:iam::111122223333:role/role-name --fargate-profile-name my-fargate-profile --selectors '[{\"namespace\": \"default\", \"labels\": {\"labelname1\": \"labelvalue1\"}}]' --subnets '[\"subnet-09d912bb63ef21b9a\", \"subnet-04ad87f71c6e5ab4d\", \"subnet-0e2907431c9988b72\"]'",
          "aws eks create-fargate-profile --cluster-name my-eks-cluster --pod-execution-role-arn arn:aws:iam::111122223333:role/role-name --fargate-profile-name my-fargate-profile --selectors '[{\"namespace\": \"default1\", \"labels\": {\"labelname1\": \"labelvalue1\", \"labelname2\": \"labelvalue2\"}}, {\"namespace\": \"default2\", \"labels\": {\"labelname1\": \"labelvalue1\", \"labelname2\": \"labelvalue2\"}}]' --subnets '[\"subnet-09d912bb63ef21b9a\", \"subnet-04ad87f71c6e5ab4d\", \"subnet-0e2907431c9988b72\"]' --tags '{\"eks-fargate-profile-key-1\": \"value-1\" , \"eks-fargate-profile-key-2\": \"value-2\"}'",
          "aws eks create-fargate-profile --cluster-name my-eks-cluster --pod-execution-role-arn arn:aws:iam::111122223333:role/role-name --fargate-profile-name my-fargate-profile --selectors '[{\"namespace\": \"prod*\", \"labels\": {\"labelname*?\": \"*value1\"}}, {\"namespace\": \"*dev*\", \"labels\": {\"labelname*?\": \"*value*\"}}]' --subnets '[\"subnet-09d912bb63ef21b9a\", \"subnet-04ad87f71c6e5ab4d\", \"subnet-0e2907431c9988b72\"]' --tags '{\"eks-fargate-profile-key-1\": \"value-1\" , \"eks-fargate-profile-key-2\": \"value-2\"}'"
        ]
      },
      "create-nodegroup": {
        "options": [
          "--cluster-name",
          "--nodegroup-name",
          "--scaling-config",
          "--disk-size",
          "--subnets",
          "--instance-types",
          "--ami-type",
          "--remote-access",
          "--node-role",
          "--labels",
          "--taints",
          "--tags",
          "--client-request-token",
          "--launch-template",
          "--update-config",
          "--node-repair-config",
          "--capacity-type",
          "--release-version",
          "--kubernetes-version",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks create-nodegroup --cluster-name my-eks-cluster --nodegroup-name my-eks-nodegroup --node-role arn:aws:iam::111122223333:role/role-name --subnets \"subnet-0e2907431c9988b72\" \"subnet-04ad87f71c6e5ab4d\" \"subnet-09d912bb63ef21b9a\" --scaling-config minSize=1,maxSize=3,desiredSize=1 --region us-east-2",
          "aws eks create-nodegroup --cluster-name my-eks-cluster --nodegroup-name my-eks-nodegroup --node-role arn:aws:iam::111122223333:role/role-name --subnets \"subnet-0e2907431c9988b72\" \"subnet-04ad87f71c6e5ab4d\" \"subnet-09d912bb63ef21b9a\" --scaling-config minSize=1,maxSize=3,desiredSize=1 --capacity-type ON_DEMAND --instance-types 'm5.large' --disk-size 50 --region us-east-2",
          "aws eks create-nodegroup --cluster-name my-eks-cluster --nodegroup-name my-eks-nodegroup --node-role arn:aws:iam::111122223333:role/role-name --subnets \"subnet-0e2907431c9988b72\" \"subnet-04ad87f71c6e5ab4d\" \"subnet-09d912bb63ef21b9a\" --scaling-config minSize=1,maxSize=5,desiredSize=4 --instance-types 't3.large' --disk-size 50 --ami-type AL2_x86_64 --capacity-type SPOT --update-config maxUnavailable=2 --labels '{\"my-eks-nodegroup-label-1\": \"value-1\" , \"my-eks-nodegroup-label-2\": \"value-2\"}' --taints '{\"key\": \"taint-key-1\" , \"value\": \"taint-value-1\", \"effect\": \"NO_EXECUTE\"}' --tags '{\"my-eks-nodegroup-key-1\": \"value-1\" , \"my-eks-nodegroup-key-2\": \"value-2\"}'"
        ]
      },
      "create-pod-identity-association": {
        "options": [
          "--cluster-name",
          "--namespace",
          "--service-account",
          "--role-arn",
          "--client-request-token",
          "--tags",
          "--disable-session-tags",
          "--target-role-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-access-entry": {
        "options": [
          "--cluster-name",
          "--principal-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-addon": {
        "options": [
          "--cluster-name",
          "--addon-name",
          "--preserve",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks delete-addon --cluster-name my-eks-cluster --addon-name my-eks-addon --preserve",
          "aws eks delete-addon --cluster-name my-eks-cluster --addon-name my-eks-addon"
        ]
      },
      "delete-cluster": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks delete-cluster --name my-eks-cluster"
        ]
      },
      "delete-eks-anywhere-subscription": {
        "options": [
          "--id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-fargate-profile": {
        "options": [
          "--cluster-name",
          "--fargate-profile-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks delete-fargate-profile --cluster-name my-eks-cluster --fargate-profile-name my-fargate-profile"
        ]
      },
      "delete-nodegroup": {
        "options": [
          "--cluster-name",
          "--nodegroup-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks delete-nodegroup --cluster-name my-eks-cluster --nodegroup-name my-eks-nodegroup"
        ]
      },
      "delete-pod-identity-association": {
        "options": [
          "--cluster-name",
          "--association-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "deregister-cluster": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks deregister-cluster --name my-eks-anywhere-cluster"
        ]
      },
      "describe-access-entry": {
        "options": [
          "--cluster-name",
          "--principal-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-addon": {
        "options": [
          "--cluster-name",
          "--addon-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks describe-addon --cluster-name my-eks-cluster --addon-name vpc-cni"
        ]
      },
      "describe-addon-configuration": {
        "options": [
          "--addon-name",
          "--addon-version",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks describe-addon-configuration --addon-name vpc-cni --addon-version v1.15.1-eksbuild.1",
          "aws eks describe-addon-configuration --addon-name coredns --addon-version v1.8.7-eksbuild.4"
        ]
      },
      "describe-addon-versions": {
        "options": [
          "--kubernetes-version",
          "--addon-name",
          "--types",
          "--publishers",
          "--owners",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks describe-addon-versions --query 'sort_by(addons &owner)[].{publisher: publisher, owner: owner, addonName: addonName, type: type}' --output table",
          "aws eks describe-addon-versions --kubernetes-version=1.26 --query 'sort_by(addons &owner)[].{publisher: publisher, owner: owner, addonName: addonName, type: type}' --output table",
          "aws eks describe-addon-versions --kubernetes-version=1.26 --addon-name=vpc-cni --query='addons[].addonVersions[].addonVersion'"
        ]
      },
      "describe-cluster": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks describe-cluster --name my-eks-cluster"
        ]
      },
      "describe-cluster-versions": {
        "options": [
          "--cluster-type",
          "--default-only",
          "--include-all",
          "--cluster-versions",
          "--status",
          "--version-status",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-eks-anywhere-subscription": {
        "options": [
          "--id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-fargate-profile": {
        "options": [
          "--cluster-name",
          "--fargate-profile-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks describe-fargate-profile --cluster-name my-eks-cluster --fargate-profile-name my-fargate-profile"
        ]
      },
      "describe-identity-provider-config": {
        "options": [
          "--cluster-name",
          "--identity-provider-config",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks describe-identity-provider-config --cluster-name my-eks-cluster --identity-provider-config type=oidc,name=my-identity-provider"
        ]
      },
      "describe-insight": {
        "options": [
          "--cluster-name",
          "--id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-nodegroup": {
        "options": [
          "--cluster-name",
          "--nodegroup-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks describe-nodegroup --cluster-name my-eks-cluster --nodegroup-name my-eks-nodegroup"
        ]
      },
      "describe-pod-identity-association": {
        "options": [
          "--cluster-name",
          "--association-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-update": {
        "options": [
          "--name",
          "--update-id",
          "--nodegroup-name",
          "--addon-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks describe-update --name my-eks-cluster --update-id 10bddb13-a71b-425a-b0a6-71cd03e59161",
          "aws eks describe-update --name my-eks-cluster --update-id e4994991-4c0f-475a-a040-427e6da52966",
          "aws eks describe-update --name my-eks-cluster --update-id b5f0ba18-9a87-4450-b5a0-825e6e84496f"
        ]
      },
      "disassociate-access-policy": {
        "options": [
          "--cluster-name",
          "--principal-arn",
          "--policy-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "disassociate-identity-provider-config": {
        "options": [
          "--cluster-name",
          "--identity-provider-config",
          "--client-request-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks disassociate-identity-provider-config --cluster-name my-eks-cluster --identity-provider-config 'type=oidc,name=my-identity-provider'"
        ]
      },
      "get-token": {
        "options": [
          "--cluster-name",
          "--role-arn",
          "--cluster-id"
        ],
        "examples": [
          "aws eks get-token --cluster-name my-eks-cluster",
          "aws eks get-token --cluster-name my-eks-cluster --role-arn arn:aws:iam::111122223333:role/eksctl-EKS-Linux-Cluster-v1-24-cluster-ServiceRole-j1k7AfTIQtnM"
        ]
      },
      "help": {
        "options": [],
        "examples": []
      },
      "list-access-entries": {
        "options": [
          "--cluster-name",
          "--associated-policy-arn",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-access-policies": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-addons": {
        "options": [
          "--cluster-name",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks list-addons --cluster-name my-eks-cluster"
        ]
      },
      "list-associated-access-policies": {
        "options": [
          "--cluster-name",
          "--principal-arn",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-clusters": {
        "options": [
          "--include",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks list-clusters"
        ]
      },
      "list-eks-anywhere-subscriptions": {
        "options": [
          "--include-status",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-fargate-profiles": {
        "options": [
          "--cluster-name",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks list-fargate-profiles --cluster-name my-eks-cluster"
        ]
      },
      "list-identity-provider-configs": {
        "options": [
          "--cluster-name",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks list-identity-provider-configs --cluster-name my-eks-cluster"
        ]
      },
      "list-insights": {
        "options": [
          "--cluster-name",
          "--filter",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-nodegroups": {
        "options": [
          "--cluster-name",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks list-nodegroups --cluster-name my-eks-cluster"
        ]
      },
      "list-pod-identity-associations": {
        "options": [
          "--cluster-name",
          "--namespace",
          "--service-account",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-tags-for-resource": {
        "options": [
          "--resource-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks list-tags-for-resource --resource-arn arn:aws:eks:us-east-2:111122223333:cluster/my-eks-cluster",
          "aws eks list-tags-for-resource --resource-arn arn:aws:eks:us-east-2:111122223333:nodegroup/my-eks-cluster/my-eks-managed-node-group/60c71ed2-2cfb-020f-a5f4-ad32477f198c",
          "aws eks list-tags-for-resource --resource-arn arn:aws:eks:us-east-2:111122223333:fargateprofile/my-eks-cluster/my-fargate-profile/d6c76780-e541-0725-c816-36754cab734b",
          "aws eks list-tags-for-resource --resource-arn arn:aws:eks:us-east-2:111122223333:addon/my-eks-cluster/vpc-cni/0ec71efc-98dd-3203-60b0-4b939b2a5e5f",
          "aws eks list-tags-for-resource --resource-arn arn:aws:eks:us-east-2:111122223333:identityproviderconfig/my-eks-cluster/oidc/my-identity-provider/8ac76722-78e4-cec1-ed76-d49eea058622"
        ]
      },
      "list-updates": {
        "options": [
          "--name",
          "--nodegroup-name",
          "--addon-name",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks list-updates --name example"
        ]
      },
      "register-cluster": {
        "options": [
          "--name",
          "--connector-config",
          "--client-request-token",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks register-cluster --name my-eks-anywhere-cluster --connector-config 'roleArn=arn:aws:iam::111122223333:role/AmazonEKSConnectorAgentRole,provider=EKS_ANYWHERE'",
          "aws eks register-cluster --name my-eks-anywhere-cluster --connector-config 'roleArn=arn:aws:iam::111122223333:role/AmazonEKSConnectorAgentRole,provider=OTHER'"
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
          "aws eks tag-resource --resource-arn arn:aws:eks:us-east-2:111122223333:cluster/my-eks-cluster --tag 'my-eks-cluster-test-1=test-value-1,my-eks-cluster-dev-1=dev-value-2'",
          "aws eks tag-resource --resource-arn arn:aws:eks:us-east-2:111122223333:nodegroup/my-eks-cluster/my-eks-managed-node-group/60c71ed2-2cfb-020f-a5f4-ad32477f198c --tag 'my-eks-nodegroup-test-1=test-value-1,my-eks-nodegroup-dev-1=dev-value-2'"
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
          "aws eks untag-resource --resource-arn arn:aws:eks:us-east-2:111122223333:cluster/my-eks-cluster --tag-keys \"my-eks-cluster-test-1\" \"my-eks-cluster-dev-1\"",
          "aws eks untag-resource --resource-arn arn:aws:eks:us-east-2:111122223333:nodegroup/my-eks-cluster/my-eks-managed-node-group/60c71ed2-2cfb-020f-a5f4-ad32477f198c --tag-keys \"my-eks-nodegroup-test-1\" \"my-eks-nodegroup-dev-1\""
        ]
      },
      "update-access-entry": {
        "options": [
          "--cluster-name",
          "--principal-arn",
          "--kubernetes-groups",
          "--client-request-token",
          "--username",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-addon": {
        "options": [
          "--cluster-name",
          "--addon-name",
          "--addon-version",
          "--service-account-role-arn",
          "--resolve-conflicts",
          "--client-request-token",
          "--configuration-values",
          "--pod-identity-associations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks update-addon --cluster-name my-eks-cluster --addon-name vpc-cni --service-account-role-arn arn:aws:iam::111122223333:role/eksctl-my-eks-cluster-addon-vpc-cni-Role1-YfakrqOC1UTm",
          "aws eks update-addon --cluster-name my-eks-cluster --addon-name vpc-cni --service-account-role-arn arn:aws:iam::111122223333:role/eksctl-my-eks-cluster-addon-vpc-cni-Role1-YfakrqOC1UTm --addon-version v1.16.4-eksbuild.2",
          "aws eks update-addon --cluster-name my-eks-cluster --addon-name vpc-cni --service-account-role-arn arn:aws:iam::111122223333:role/eksctl-my-eks-cluster-addon-vpc-cni-Role1-YfakrqOC1UTm --addon-version v1.16.4-eksbuild.2 --configuration-values '{\"resources\": {\"limits\":{\"cpu\":\"100m\"}, \"requests\":{\"cpu\":\"50m\"}}}' --resolve-conflicts PRESERVE",
          "aws eks update-addon --cluster-name my-eks-cluster --addon-name vpc-cni --service-account-role-arn arn:aws:iam::111122223333:role/eksctl-my-eks-cluster-addon-vpc-cni-Role1-YfakrqOC1UTm --addon-version v1.17.1-eksbuild.1 --configuration-values 'file://configuration-values.json' --resolve-conflicts PRESERVE",
          "aws eks update-addon --cluster-name my-eks-cluster --addon-name vpc-cni --service-account-role-arn arn:aws:iam::111122223333:role/eksctl-my-eks-cluster-addon-vpc-cni-Role1-YfakrqOC1UTm --addon-version v1.18.0-eksbuild.1 --configuration-values 'file://configuration-values.yaml' --resolve-conflicts PRESERVE"
        ]
      },
      "update-cluster-config": {
        "options": [
          "--name",
          "--resources-vpc-config",
          "--logging",
          "--client-request-token",
          "--access-config",
          "--upgrade-policy",
          "--zonal-shift-config",
          "--compute-config",
          "--kubernetes-network-config",
          "--storage-config",
          "--remote-network-config",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks update-cluster-config --name example --resources-vpc-config endpointPublicAccess=false,endpointPrivateAccess=true",
          "aws eks update-cluster-config --name example --logging '{\"clusterLogging\":[{\"types\":[\"api\",\"audit\",\"authenticator\",\"controllerManager\",\"scheduler\"],\"enabled\":true}]}'"
        ]
      },
      "update-cluster-version": {
        "options": [
          "--name",
          "--client-request-token",
          "--force",
          "--kubernetes-version",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks update-cluster-version --name my-eks-cluster --kubernetes-version 1.27"
        ]
      },
      "update-eks-anywhere-subscription": {
        "options": [
          "--id",
          "--auto-renew",
          "--client-request-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-kubeconfig": {
        "options": [
          "--name",
          "--kubeconfig",
          "--role-arn",
          "--dry-run",
          "--verbose",
          "--alias",
          "--user-alias",
          "--assume-role-arn"
        ],
        "examples": [
          "aws eks update-kubeconfig --name my-eks-cluster",
          "aws eks update-kubeconfig --name my-eks-cluster --role-arn arn:aws:iam::111122223333:role/eksctl-EKS-Linux-Cluster-v1-24-cluster-ServiceRole-j1k7AfTIQtnM",
          "aws eks update-kubeconfig --name my-eks-cluster --role-arn arn:aws:iam::111122223333:role/eksctl-EKS-Linux-Cluster-v1-24-cluster-ServiceRole-j1k7AfTIQtnM --alias stage-eks-cluster --user-alias john",
          "aws eks update-kubeconfig --name my-eks-cluster --role-arn arn:aws:iam::111122223333:role/eksctl-EKS-Linux-Cluster-v1-24-cluster-ServiceRole-j1k7AfTIQtnM --alias stage-eks-cluster --user-alias john --verbose"
        ]
      },
      "update-nodegroup-config": {
        "options": [
          "--cluster-name",
          "--nodegroup-name",
          "--labels",
          "--taints",
          "--scaling-config",
          "--update-config",
          "--node-repair-config",
          "--client-request-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks update-nodegroup-config --cluster-name my-eks-cluster --nodegroup-name my-eks-nodegroup --labels 'addOrUpdateLabels={my-eks-nodegroup-label-1=value-1,my-eks-nodegroup-label-2=value-2}' --taints 'addOrUpdateTaints=[{key=taint-key-1,value=taint-value-1,effect=NO_EXECUTE}]'",
          "aws eks update-nodegroup-config --cluster-name my-eks-cluster --nodegroup-name my-eks-nodegroup --labels 'removeLabels=my-eks-nodegroup-label-1, my-eks-nodegroup-label-2' --taints 'removeTaints=[{key=taint-key-1,value=taint-value-1,effect=NO_EXECUTE}]'",
          "aws eks update-nodegroup-config --cluster-name my-eks-cluster --nodegroup-name my-eks-nodegroup --labels 'addOrUpdateLabels={my-eks-nodegroup-new-label-1=new-value-1,my-eks-nodegroup-new-label-2=new-value-2},removeLabels=my-eks-nodegroup-label-1, my-eks-nodegroup-label-2' --taints 'addOrUpdateTaints=[{key=taint-new-key-1,value=taint-new-value-1,effect=PREFER_NO_SCHEDULE}],removeTaints=[{key=taint-key-1,value=taint-value-1,effect=NO_EXECUTE}]'",
          "aws eks update-nodegroup-config --cluster-name my-eks-cluster --nodegroup-name my-eks-nodegroup --scaling-config minSize=1,maxSize=5,desiredSize=2 --update-config maxUnavailable=2"
        ]
      },
      "update-nodegroup-version": {
        "options": [
          "--cluster-name",
          "--nodegroup-name",
          "--release-version",
          "--launch-template",
          "--force",
          "--client-request-token",
          "--kubernetes-version",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws eks update-nodegroup-version --cluster-name my-eks-cluster --nodegroup-name my-eks-nodegroup --no-force",
          "aws eks update-nodegroup-version --cluster-name my-eks-cluster --nodegroup-name my-eks-nodegroup --kubernetes-version '1.26' --release-version '1.26.12-20240307' --no-force"
        ]
      },
      "update-pod-identity-association": {
        "options": [
          "--cluster-name",
          "--association-id",
          "--role-arn",
          "--client-request-token",
          "--disable-session-tags",
          "--target-role-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "wait": {
        "options": [],
        "examples": [
          "aws eks wait cluster-active --name example",
          "aws eks wait cluster-deleted --name example"
        ]
      }
    }
  }
};
