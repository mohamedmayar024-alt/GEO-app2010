export type RewardKind = 'coupon' | 'donation' | 'tree';

export interface Reward {
  id: string;
  kind: RewardKind;
  title: string;
  cost: number;
  description: string;
}

export const rewards: Reward[] = [
  {
    id: 'coupon',
    kind: 'coupon',
    title: 'كوبون خصم',
    cost: 1000,
    description: 'يصدر لك كود خصم برقم مرجعي يمكن استخدامه مع الشركاء المعتمدين.',
  },
  {
    id: 'donation',
    kind: 'donation',
    title: 'التبرع لجمعية خيرية',
    cost: 500,
    description: 'تسجيل تبرع باسمك لدعم جمعية تعمل في مجال إعادة التدوير.',
  },
  {
    id: 'tree',
    kind: 'tree',
    title: 'زراعة شجرة (رقمياً)',
    cost: 250,
    description: 'شهادة رقمية باسمك تؤكد زراعة شجرة في إطار حملات GEO.',
  },
];

export function findReward(id: string): Reward | undefined {
  return rewards.find((reward) => reward.id === id);
}
