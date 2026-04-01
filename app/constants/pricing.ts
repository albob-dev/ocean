import { Pricing } from "@/.next/types/interfaces";

 export const PricingItems:Pricing[]=[
    {
        title: 'freelancer',
        des: 'The essentials to previde your best work for your client.',
        monthlyPrice: 15,
        annuthlyPrice: 144,
        feature: [
            '5 product ',
            'Up to 100 subscribers',
            'Basic analytics',
            '24-hour support response time'
        ],
        glowPosition: 'right'

    },
    {
        title: 'startup',
        des: 'A plan that scales with your growing busines',
        monthlyPrice: 30,
        annuthlyPrice: 288,
        feature: [
            '25 product ',
            'Up to 10,000 subscribers',
            'Basic analytics',
            '48-hour support response time',
            'Marketing automation'
        ],
       isMostPopuler: true
    },
    {
        title: 'enterprise',
        des: 'Dedicated support and infrastructure for your company',
        monthlyPrice: 48,
        annuthlyPrice: 576,
        feature: [
            'unlimited product ',
            'unlimited subscribers',
            'Advanced analytics',
            '1-hour Dedicated support response time',
            'Custom reporting tools'
        ],
        glowPosition:"left"
       
    }
 ]