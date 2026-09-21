import { Building2 } from "lucide-react";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-7 w-7 text-vibrant-orange" />
              <span className="text-lg font-bold text-white">
                Real<span className="text-vibrant-orange">Estate</span>X
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              全球领先的 RWA 房地产代币化投资平台。让每个人都能像买股票一样投资优质房产。
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">产品</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/marketplace" className="hover:text-vibrant-orange transition-colors">房产市场</Link></li>
              <li><Link href="#" className="hover:text-vibrant-orange transition-colors">收益计算器</Link></li>
              <li><Link href="#" className="hover:text-vibrant-orange transition-colors">API 文档</Link></li>
              <li><Link href="#" className="hover:text-vibrant-orange transition-colors">开发者</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">公司</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-vibrant-orange transition-colors">关于我们</Link></li>
              <li><Link href="#" className="hover:text-vibrant-orange transition-colors">博客</Link></li>
              <li><Link href="#" className="hover:text-vibrant-orange transition-colors">招聘</Link></li>
              <li><Link href="#" className="hover:text-vibrant-orange transition-colors">联系我们</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">法律</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-vibrant-orange transition-colors">使用条款</Link></li>
              <li><Link href="#" className="hover:text-vibrant-orange transition-colors">隐私政策</Link></li>
              <li><Link href="#" className="hover:text-vibrant-orange transition-colors">免责声明</Link></li>
              <li><Link href="#" className="hover:text-vibrant-orange transition-colors">合规信息</Link></li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2024-2026 RealEstateX. All rights reserved.</p>
          <p>
            本平台不构成投资建议。投资有风险，请谨慎决策。过往业绩不代表未来表现。
          </p>
        </div>
      </div>
    </footer>
  );
}
