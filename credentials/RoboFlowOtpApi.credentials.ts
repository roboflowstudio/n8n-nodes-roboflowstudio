import type { IAuthenticateGeneric, Icon, ICredentialTestRequest, ICredentialType, INodeProperties } from 'n8n-workflow';

export class RoboFlowOtpApi implements ICredentialType {
	name = 'roboFlowOtpApi';

	displayName = 'RoboFlow Studio OTP API';

	icon: Icon = { light: 'file:../icons/roboflow.svg', dark: 'file:../icons/roboflow.dark.svg' };

	documentationUrl = 'https://github.com/roboflowstudio/n8n-nodes-roboflowstudio?tab=readme-ov-file#whatsapp-otp';

	properties: INodeProperties[] = [
		{
			displayName: 'OTP Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			placeholder: 'rf_live_…',
			description:
				'The project OTP key from RoboFlow: Integrations, WhatsApp OTP, Create key. It is shown once. It only sends and checks codes; normal API keys do not work here.',
		},
		{
			displayName: 'Base URL',
			name: 'baseUrl',
			type: 'string',
			required: true,
			default: 'https://roboflows.studio',
			description: 'The address of the RoboFlow app. Keep the default unless RoboFlow told you another one.',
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

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.baseUrl.replace(/\\/+$/, "")}}/api/engine/v1',
			url: '/otp/me',
			method: 'GET',
		},
	};
}
