import {
  Users,
  UserPlus,
  FileText,
  Shield,
  BadgeCheck,
  UserCog,
  Briefcase,
} from "lucide-react";

type RoleList = {
  [key: number]: number[];
};

export const menuItems = [
  {
    id: 1,
    title: "プロフィール編集",
    description: "個人情報の確認と編集、アカウント設定",
    icon: UserCog,
    href: "/dashboard/profile",
    color: "bg-indigo-500",
  },
  {
    id: 2,
    title: "メンバー管理",
    description: "チームメンバーの追加、編集、権限管理",
    icon: Users,
    href: "/dashboard/members",
    color: "bg-blue-500",
  },
  {
    id: 3,
    title: "業務実績",
    description: "実績の管理、案件情報の記録",
    icon: Briefcase,
    href: "/dashboard/business",
    color: "bg-yellow-500",
  },
  {
    id: 4,
    title: "採用管理",
    description: "求人掲載、応募者管理、面接スケジュール",
    icon: UserPlus,
    href: "/dashboard/recruitment",
    color: "bg-green-500",
  },
  {
    id: 5,
    title: "プライバシーポリシー",
    description: "プライバシーポリシーの確認と編集",
    icon: FileText,
    href: "/dashboard/privacy",
    color: "bg-purple-500",
  },
  {
    id: 6,
    title: "品質管理",
    description: "サービス品質の監視と改善",
    icon: BadgeCheck,
    href: "/dashboard/quality",
    color: "bg-orange-500",
  },
  {
    id: 7,
    title: "セキュリティー",
    description: "セキュリティ設定とアクセス管理",
    icon: Shield,
    href: "/dashboard/security",
    color: "bg-red-500",
  },
];

export const roleMenuList: RoleList = {
  1: [1, 2, 3, 4, 5, 6, 7], // 管理者
  2: [1], // 一般ユーザー
};
