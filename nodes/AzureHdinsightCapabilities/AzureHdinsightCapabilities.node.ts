import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureHdinsightCapabilities implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Hdinsight Capabilities',
                name: 'N8nDevAzureHdinsightCapabilities',
                icon: { light: 'file:./azure-hdinsight-capabilities.png', dark: 'file:./azure-hdinsight-capabilities.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'HDInsight Management Client.',
                defaults: { name: 'Azure Hdinsight Capabilities' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureHdinsightCapabilitiesApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
