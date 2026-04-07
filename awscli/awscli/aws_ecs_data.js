window.awsCliDataChunk = {
  "ecs": {
    "label": "Ecs",
    "actions": {
      "create-capacity-provider": {
        "options": [
          "--name",
          "--auto-scaling-group-provider",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs create-capacity-provider --name \"MyCapacityProvider\" --auto-scaling-group-provider \"autoScalingGroupArn=arn:aws:autoscaling:us-east-1:123456789012:autoScalingGroup:57ffcb94-11f0-4d6d-bf60-3bac5EXAMPLE:autoScalingGroupName/MyASG,managedScaling={status=ENABLED,targetCapacity=100},managedTerminationProtection=ENABLED\""
        ]
      },
      "create-cluster": {
        "options": [
          "--cluster-name",
          "--tags",
          "--settings",
          "--configuration",
          "--capacity-providers",
          "--default-capacity-provider-strategy",
          "--service-connect-defaults",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs create-cluster --cluster-name MyCluster --settings name=containerInsights,value=enhanced",
          "aws ecs create-cluster --cluster-name MyCluster --capacity-providers MyCapacityProvider1 MyCapacityProvider2 --default-capacity-provider-strategy capacityProvider=MyCapacityProvider1,weight=1 capacityProvider=MyCapacityProvider2,weight=1",
          "aws ecs create-cluster --cluster-name MyCluster --tags key=key1,value=value1 key=key2,value=value2"
        ]
      },
      "create-service": {
        "options": [
          "--cluster",
          "--service-name",
          "--task-definition",
          "--availability-zone-rebalancing",
          "--load-balancers",
          "--service-registries",
          "--desired-count",
          "--client-token",
          "--launch-type",
          "--capacity-provider-strategy",
          "--platform-version",
          "--role",
          "--deployment-configuration",
          "--placement-constraints",
          "--placement-strategy",
          "--network-configuration",
          "--health-check-grace-period-seconds",
          "--scheduling-strategy",
          "--deployment-controller",
          "--tags",
          "--enable-ecs-managed-tags",
          "--propagate-tags",
          "--enable-execute-command",
          "--service-connect-configuration",
          "--log-driver",
          "--volume-configurations",
          "--vpc-lattice-configurations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs create-service --cluster MyCluster --service-name MyService --task-definition sample-fargate:1 --desired-count 2 --launch-type FARGATE --platform-version LATEST --network-configuration 'awsvpcConfiguration={subnets=[subnet-12344321],securityGroups=[sg-12344321],assignPublicIp=ENABLED}' --tags key=key1,value=value1 key=key2,value=value2 key=key3,value=value3",
          "aws ecs create-service --cluster MyCluster --service-name ecs-simple-service --task-definition sleep360:2 --desired-count 1",
          "aws ecs create-service --cluster MyCluster --service-name MyService --deployment-controller type=EXTERNAL --desired-count 1",
          "aws ecs create-service --cluster MyCluster --service-name ecs-simple-service-elb --cli-input-json file://ecs-simple-service-elb.json",
          "aws ecs create-service --cli-input-json file://ecs-simple-service-ebs.json"
        ]
      },
      "create-task-set": {
        "options": [
          "--service",
          "--cluster",
          "--external-id",
          "--task-definition",
          "--network-configuration",
          "--load-balancers",
          "--service-registries",
          "--launch-type",
          "--capacity-provider-strategy",
          "--platform-version",
          "--scale",
          "--client-token",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs create-task-set --cluster MyCluster --service MyService --task-definition MyTaskDefinition:2 --network-configuration \"awsvpcConfiguration={subnets=[subnet-12344321],securityGroups=[sg-12344321]}\""
        ]
      },
      "delete-account-setting": {
        "options": [
          "--name",
          "--principal-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs delete-account-setting --name serviceLongArnFormat --principal-arn arn:aws:iam::123456789012:user/MyUser"
        ]
      },
      "delete-attributes": {
        "options": [
          "--cluster",
          "--attributes",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs delete-attributes --attributes name=stack,targetId=arn:aws:ecs:us-west-2:130757420319:container-instance/1c3be8ed-df30-47b4-8f1e-6e68ebd01f34"
        ]
      },
      "delete-capacity-provider": {
        "options": [
          "--capacity-provider",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs delete-capacity-provider --capacity-provider arn:aws:ecs:us-west-2:123456789012:capacity-provider/ExampleCapacityProvider",
          "aws ecs delete-capacity-provider --capacity-provider ExampleCapacityProvider"
        ]
      },
      "delete-cluster": {
        "options": [
          "--cluster",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs delete-cluster --cluster MyCluster"
        ]
      },
      "delete-service": {
        "options": [
          "--cluster",
          "--service",
          "--force",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs delete-service --cluster MyCluster --service MyService1 --force"
        ]
      },
      "delete-task-definitions": {
        "options": [
          "--task-definitions",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs delete-task-definitions --task-definition curltest:1"
        ]
      },
      "delete-task-set": {
        "options": [
          "--cluster",
          "--service",
          "--task-set",
          "--force",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs delete-task-set --cluster MyCluster --service MyService --task-set arn:aws:ecs:us-west-2:123456789012:task-set/MyCluster/MyService/ecs-svc/1234567890123456789 --force"
        ]
      },
      "deploy": {
        "options": [
          "--service",
          "--task-definition",
          "--codedeploy-appspec",
          "--cluster",
          "--codedeploy-application",
          "--codedeploy-deployment-group"
        ],
        "examples": []
      },
      "deregister-container-instance": {
        "options": [
          "--cluster",
          "--container-instance",
          "--force",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs deregister-container-instance --cluster arn:aws:ecs:us-west-2:123456789012:cluster/MyCluster --container-instance arn:aws:ecs:us-west-2:123456789012:container-instance/a1b2c3d4-5678-90ab-cdef-11111EXAMPLE --force"
        ]
      },
      "deregister-task-definition": {
        "options": [
          "--task-definition",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs deregister-task-definition --task-definition curler:1"
        ]
      },
      "describe-capacity-providers": {
        "options": [
          "--capacity-providers",
          "--include",
          "--max-results",
          "--next-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs describe-capacity-providers",
          "aws ecs describe-capacity-providers --capacity-providers MyCapacityProvider --include TAGS"
        ]
      },
      "describe-clusters": {
        "options": [
          "--clusters",
          "--include",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs describe-clusters --cluster default",
          "aws ecs describe-clusters --include ATTACHMENTS --clusters sampleCluster"
        ]
      },
      "describe-container-instances": {
        "options": [
          "--cluster",
          "--container-instances",
          "--include",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs describe-container-instances --cluster update --container-instances a1b2c3d4-5678-90ab-cdef-11111EXAMPLE"
        ]
      },
      "describe-service-deployments": {
        "options": [
          "--service-deployment-arns",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs describe-service-deployments --service-deployment-arn arn:aws:ecs:us-east-1:123456789012:service-deployment/example-cluster/example-service/ejGvqq2ilnbKT9qj0vLJe"
        ]
      },
      "describe-service-revisions": {
        "options": [
          "--service-revision-arns",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs describe-service-revisions --service-revision-arns arn:aws:ecs:us-east-1:123456789012:service-revision/example-cluster/example-service/1485800978477494678"
        ]
      },
      "describe-services": {
        "options": [
          "--cluster",
          "--services",
          "--include",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs describe-services --services my-http-service"
        ]
      },
      "describe-task-definition": {
        "options": [
          "--task-definition",
          "--include",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs describe-task-definition --task-definition hello_world:8"
        ]
      },
      "describe-task-sets": {
        "options": [
          "--cluster",
          "--service",
          "--task-sets",
          "--include",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs describe-task-sets --cluster MyCluster --service MyService --task-sets arn:aws:ecs:us-west-2:123456789012:task-set/MyCluster/MyService/ecs-svc/1234567890123456789"
        ]
      },
      "describe-tasks": {
        "options": [
          "--cluster",
          "--tasks",
          "--include",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs describe-tasks --cluster MyCluster --tasks arn:aws:ecs:us-east-1:123456789012:task/MyCluster/4d590253bb114126b7afa7b58EXAMPLE",
          "aws ecs describe-tasks --cluster MyCluster --tasks \"74de0355a10a4f979ac495c14EXAMPLE\" \"d789e94343414c25b9f6bd59eEXAMPLE\""
        ]
      },
      "discover-poll-endpoint": {
        "options": [
          "--container-instance",
          "--cluster",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "execute-command": {
        "options": [
          "--cluster",
          "--container",
          "--command",
          "--interactive",
          "--task",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs execute-command --cluster MyCluster --task arn:aws:ecs:us-east-1:123456789012:task/MyCluster/d789e94343414c25b9f6bd59eEXAMPLE --container MyContainer --interactive --command \"/bin/sh\""
        ]
      },
      "get-task-protection": {
        "options": [
          "--cluster",
          "--tasks",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs get-task-protection --cluster ECS-project-update-cluster --tasks c43ed3b1331041f289316f958adb6a24"
        ]
      },
      "help": {
        "options": [],
        "examples": []
      },
      "list-account-settings": {
        "options": [
          "--name",
          "--value",
          "--principal-arn",
          "--effective-settings",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs list-account-settings --effective-settings",
          "aws ecs list-account-settings --principal-arn arn:aws:iam::123456789012:user/MyUser"
        ]
      },
      "list-attributes": {
        "options": [
          "--cluster",
          "--target-type",
          "--attribute-name",
          "--attribute-value",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs list-attributes --target-type container-instance --attribute-name stack --attribute-value production --cluster default"
        ]
      },
      "list-clusters": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs list-clusters"
        ]
      },
      "list-container-instances": {
        "options": [
          "--cluster",
          "--filter",
          "--status",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs list-container-instances --cluster MyCluster"
        ]
      },
      "list-service-deployments": {
        "options": [
          "--service",
          "--cluster",
          "--status",
          "--created-at",
          "--next-token",
          "--max-results",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs list-service-deployments --service arn:aws:ecs:us-east-1:123456789012:service/example-cluster/example-service"
        ]
      },
      "list-services": {
        "options": [
          "--cluster",
          "--launch-type",
          "--scheduling-strategy",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs list-services --cluster MyCluster"
        ]
      },
      "list-services-by-namespace": {
        "options": [
          "--namespace",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs list-services-by-namespace --namespace service-connect"
        ]
      },
      "list-tags-for-resource": {
        "options": [
          "--resource-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs list-tags-for-resource --resource-arn arn:aws:ecs:us-west-2:123456789012:cluster/MyCluster"
        ]
      },
      "list-task-definition-families": {
        "options": [
          "--family-prefix",
          "--status",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs list-task-definition-families",
          "aws ecs list-task-definition-families --family-prefix hpcc"
        ]
      },
      "list-task-definitions": {
        "options": [
          "--family-prefix",
          "--status",
          "--sort",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs list-task-definitions",
          "aws ecs list-task-definitions --family-prefix wordpress"
        ]
      },
      "list-tasks": {
        "options": [
          "--cluster",
          "--container-instance",
          "--family",
          "--started-by",
          "--service-name",
          "--desired-status",
          "--launch-type",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs list-tasks --cluster default",
          "aws ecs list-tasks --cluster default --container-instance a1b2c3d4-5678-90ab-cdef-33333EXAMPLE"
        ]
      },
      "put-account-setting": {
        "options": [
          "--name",
          "--value",
          "--principal-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs put-account-setting --name containerInsights --value enhanced"
        ]
      },
      "put-account-setting-default": {
        "options": [
          "--name",
          "--value",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs put-account-setting-default --name serviceLongArnFormat --value enabled"
        ]
      },
      "put-attributes": {
        "options": [
          "--cluster",
          "--attributes",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs put-attributes --attributes name=stack,value=production,targetId=arn:aws:ecs:us-west-2:130757420319:container-instance/1c3be8ed-df30-47b4-8f1e-6e68ebd01f34"
        ]
      },
      "put-cluster-capacity-providers": {
        "options": [
          "--cluster",
          "--capacity-providers",
          "--default-capacity-provider-strategy",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs put-cluster-capacity-providers --cluster MyCluster --capacity-providers MyCapacityProvider1 MyCapacityProvider2 --default-capacity-provider-strategy capacityProvider=MyCapacityProvider1,weight=1 capacityProvider=MyCapacityProvider2,weight=1",
          "aws ecs put-cluster-capacity-providers --cluster MyCluster --capacity-providers MyCapacityProvider1 --default-capacity-provider-strategy capacityProvider=MyCapacityProvider1,weight=1,base=0",
          "aws ecs put-cluster-capacity-providers --cluster MyCluster --capacity-providers [] --default-capacity-provider-strategy []"
        ]
      },
      "register-container-instance": {
        "options": [
          "--cluster",
          "--instance-identity-document",
          "--instance-identity-document-signature",
          "--total-resources",
          "--version-info",
          "--container-instance-arn",
          "--attributes",
          "--platform-devices",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "register-task-definition": {
        "options": [
          "--family",
          "--task-role-arn",
          "--execution-role-arn",
          "--network-mode",
          "--container-definitions",
          "--init",
          "--hostname",
          "--add-host",
          "--volumes",
          "--placement-constraints",
          "--requires-compatibilities",
          "--cpu",
          "--memory",
          "--tags",
          "--pid-mode",
          "--ipc-mode",
          "--proxy-configuration",
          "--inference-accelerators",
          "--ephemeral-storage",
          "--runtime-platform",
          "--enable-fault-injection",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs register-task-definition --cli-input-json file://<path_to_json_file>/sleep360.json",
          "aws ecs register-task-definition --family sleep360 --container-definitions \"[{ \"name \": \"sleep \", \"image \": \"busybox \", \"cpu \":10, \"command \":[ \"sleep \", \"360 \"], \"memory \":10, \"essential \":true}]\""
        ]
      },
      "run-task": {
        "options": [
          "--capacity-provider-strategy",
          "--cluster",
          "--count",
          "--enable-ecs-managed-tags",
          "--enable-execute-command",
          "--group",
          "--launch-type",
          "--network-configuration",
          "--overrides",
          "--placement-constraints",
          "--placement-strategy",
          "--platform-version",
          "--propagate-tags",
          "--reference-id",
          "--started-by",
          "--tags",
          "--task-definition",
          "--client-token",
          "--volume-configurations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs run-task --cluster default --task-definition sleep360:1 --client-token 550e8400-e29b-41d4-a716-446655440000",
          "aws ecs run-task --cli-input-json file://ebs.json"
        ]
      },
      "start-task": {
        "options": [
          "--cluster",
          "--container-instances",
          "--enable-ecs-managed-tags",
          "--enable-execute-command",
          "--group",
          "--network-configuration",
          "--overrides",
          "--propagate-tags",
          "--reference-id",
          "--started-by",
          "--tags",
          "--task-definition",
          "--volume-configurations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs start-task --task-definition sleep360 --container-instances 765936fadbdd46b5991a4bd70c2a43d4",
          "aws ecs start-task --cli-input-json file://ebs.json --container-instances 765936fadbdd46b5991a4bd70c2a43d4"
        ]
      },
      "stop-service-deployment": {
        "options": [
          "--service-deployment-arn",
          "--stop-type",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "stop-task": {
        "options": [
          "--cluster",
          "--task",
          "--reason",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs stop-task --task 666fdccc2e2d4b6894dd422f4eeee8f8"
        ]
      },
      "submit-attachment-state-changes": {
        "options": [
          "--cluster",
          "--attachments",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "submit-container-state-change": {
        "options": [
          "--cluster",
          "--task",
          "--container-name",
          "--runtime-id",
          "--status",
          "--exit-code",
          "--reason",
          "--network-bindings",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "submit-task-state-change": {
        "options": [
          "--cluster",
          "--task",
          "--status",
          "--reason",
          "--containers",
          "--attachments",
          "--managed-agents",
          "--pull-started-at",
          "--pull-stopped-at",
          "--execution-stopped-at",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "tag-resource": {
        "options": [
          "--resource-arn",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs tag-resource --resource-arn arn:aws:ecs:us-west-2:123456789012:cluster/MyCluster --tags key=key1,value=value1",
          "aws ecs tag-resource --resource-arn arn:aws:ecs:us-west-2:123456789012:cluster/MyCluster --tags key=key1,value=value1 key=key2,value=value2 key=key3,value=value3"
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
          "aws ecs untag-resource --resource-arn arn:aws:ecs:us-west-2:123456789012:cluster/MyCluster --tag-keys key1,key2"
        ]
      },
      "update-capacity-provider": {
        "options": [
          "--name",
          "--auto-scaling-group-provider",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-cluster": {
        "options": [
          "--cluster",
          "--settings",
          "--configuration",
          "--service-connect-defaults",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs update-cluster --cluster ECS-project-update-cluster --settings name=containerInsights,value=enabled",
          "aws ecs update-cluster --cluster ECS-project-update-cluster --service-connect-defaults namespace=test"
        ]
      },
      "update-cluster-settings": {
        "options": [
          "--cluster",
          "--settings",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs update-cluster-settings --cluster MyCluster --settings name=containerInsights,value=enhanced"
        ]
      },
      "update-container-agent": {
        "options": [
          "--cluster",
          "--container-instance",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs update-container-agent --cluster default --container-instance a1b2c3d4-5678-90ab-cdef-11111EXAMPLE"
        ]
      },
      "update-container-instances-state": {
        "options": [
          "--cluster",
          "--container-instances",
          "--status",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs update-container-instances-state --container-instances 765936fadbdd46b5991a4bd70c2a43d4 --status DRAINING"
        ]
      },
      "update-service": {
        "options": [
          "--cluster",
          "--service",
          "--desired-count",
          "--task-definition",
          "--capacity-provider-strategy",
          "--deployment-configuration",
          "--availability-zone-rebalancing",
          "--network-configuration",
          "--placement-constraints",
          "--placement-strategy",
          "--platform-version",
          "--force-new-deployment",
          "--health-check-grace-period-seconds",
          "--enable-execute-command",
          "--enable-ecs-managed-tags",
          "--load-balancers",
          "--propagate-tags",
          "--service-registries",
          "--service-connect-configuration",
          "--log-driver",
          "--volume-configurations",
          "--vpc-lattice-configurations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs update-service --cluster test --service my-http-service --task-definition amazon-ecs-sample",
          "aws ecs update-service --cluster MyCluster --service my-http-service --desired-count 2",
          "aws ecs update-service --cli-input-json file://ebs.json",
          "aws ecs update-service --cluster mycluster --task-definition mytaskdef --service my-http-service --desired-count 2 --volume-configurations \"[]\"",
          "aws ecs update-service --cluster MyCluster --service my-http-service --availability-zone-rebalancing ENABLED"
        ]
      },
      "update-service-primary-task-set": {
        "options": [
          "--cluster",
          "--service",
          "--primary-task-set",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs update-service-primary-task-set --cluster MyCluster --service MyService --primary-task-set arn:aws:ecs:us-west-2:123456789012:task-set/MyCluster/MyService/ecs-svc/1234567890123456789"
        ]
      },
      "update-task-protection": {
        "options": [
          "--cluster",
          "--tasks",
          "--protection-enabled",
          "--expires-in-minutes",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs update-task-protection --cluster ECS-project-update-cluster --tasks c43ed3b1331041f289316f958adb6a24 --protection-enabled --expires-in-minutes 300",
          "aws ecs update-task-protection --cluster ECS-project-update-cluster --tasks c43ed3b1331041f289316f958adb6a24 --no-protection-enabled"
        ]
      },
      "update-task-set": {
        "options": [
          "--cluster",
          "--service",
          "--task-set",
          "--scale",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ecs update-task-set --cluster MyCluster --service MyService --task-set arn:aws:ecs:us-west-2:123456789012:task-set/MyCluster/MyService/ecs-svc/1234567890123456789 --scale value=50,unit=PERCENT"
        ]
      },
      "wait": {
        "options": [],
        "examples": []
      }
    }
  }
};
