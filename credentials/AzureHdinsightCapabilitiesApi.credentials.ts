import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureHdinsightCapabilitiesApi implements ICredentialType {
        name = 'N8nDevAzureHdinsightCapabilitiesApi';

        displayName = 'Azure Hdinsight Capabilities API';

        icon: Icon = { light: 'file:../nodes/AzureHdinsightCapabilities/azure-hdinsight-capabilities.png', dark: 'file:../nodes/AzureHdinsightCapabilities/azure-hdinsight-capabilities.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Hdinsight Capabilities API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
