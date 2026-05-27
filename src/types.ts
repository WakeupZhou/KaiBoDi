/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface BusinessPillar {
  id: string;
  title: string;
  desc: string;
  features: string[];
  iconName: string;
}

export interface BrandAdvantage {
  id: string;
  title: string;
  desc: string;
  highlight: string;
  badge: string;
}

export interface ComponentSample {
  category: string;
  name: string;
  packageType: string;
  useCase: string;
  stockStatus: '有现货' | '稳定供应' | '常备现货';
}

export interface QuoteCalculation {
  itemType: string;
  volume: number;
  urgency: 'regular' | 'express';
}
