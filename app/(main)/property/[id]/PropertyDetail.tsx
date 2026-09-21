"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Calendar,
  Building2,
  Flame,
  Shield,
  TrendingUp,
  Clock,
  CheckCircle,
  FileText,
  Lock,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ExternalLink,
  Home,
  Ruler,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Property } from "@/lib/mock-data";
import { formatCurrency, calculateROI } from "@/lib/calculator";

function useCountdown(deadline: string) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const tick = () => {
      const diff = new Date(deadline).getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [deadline]);

  return timeLeft;
}

export default function PropertyDetail({
  propertyId,
}: {
  propertyId: string;
}) {
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [purchaseStep, setPurchaseStep] = useState<
    "idle" | "confirming" | "success"
  >("idle");

  useEffect(() => {
    fetch(`/api/properties/${propertyId}`)
      .then((res) => res.json())
      .then((data) => {
        setProperty(data.property);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [propertyId]);

  if (loading) {
    return <PropertySkeleton />;
  }

  if (!property) {
    return (
      <div className="pt-24 pb-16 text-center">
        <p className="text-gray-500 text-lg">房产未找到</p>
        <Link href="/marketplace">
          <Button className="mt-4">返回市场</Button>
        </Link>
      </div>
    );
  }

  return (
    <PropertyContent
      property={property}
      galleryIndex={galleryIndex}
      setGalleryIndex={setGalleryIndex}
      quantity={quantity}
      setQuantity={setQuantity}
      purchaseStep={purchaseStep}
      setPurchaseStep={setPurchaseStep}
    />
  );
}

function PropertyContent({
  property,
  galleryIndex,
  setGalleryIndex,
  quantity,
  setQuantity,
  purchaseStep,
  setPurchaseStep,
}: {
  property: Property;
  galleryIndex: number;
  setGalleryIndex: (i: number) => void;
  quantity: number;
  setQuantity: (q: number) => void;
  purchaseStep: "idle" | "confirming" | "success";
  setPurchaseStep: (s: "idle" | "confirming" | "success") => void;
}) {
  const countdown = useCountdown(property.deal_deadline);
  const soldPercent = Math.round(
    (property.sold_tokens / property.total_tokens) * 100
  );
  const remaining = property.total_tokens - property.sold_tokens;
  const totalCost = quantity * property.token_price;
  const ownershipPercent = ((quantity / property.total_tokens) * 100).toFixed(4);
  const monthlyIncome = (
    (quantity / property.total_tokens) *
    property.rental_analysis.net_rent_monthly
  ).toFixed(2);
  const roi5yr = calculateROI(totalCost, property.apy, 5);
  const roi10yr = calculateROI(totalCost, property.apy, 10);
  const capRate = (
    ((property.rental_analysis.net_rent_monthly * 12) / property.total_value) *
    100
  ).toFixed(1);

  const handlePurchase = () => {
    setPurchaseStep("confirming");
  };

  const confirmPurchase = () => {
    setPurchaseStep("success");
    setTimeout(() => {
      setPurchaseStep("idle");
    }, 4000);
  };

  return (
    <div className="pt-20 pb-16 bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link
            href="/marketplace"
            className="flex items-center gap-1 hover:text-vibrant-orange transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            返回市场
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{property.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Images + Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Gallery */}
            <div className="relative rounded-2xl overflow-hidden bg-white border border-gray-100">
              <div className="relative h-72 sm:h-96 md:h-[480px]">
                <Image
                  src={property.gallery[galleryIndex]}
                  alt={property.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  priority
                />
                {/* Gallery nav */}
                {property.gallery.length > 1 && (
                  <>
                    <button
                      className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
                      onClick={() =>
                        setGalleryIndex(
                          galleryIndex === 0
                            ? property.gallery.length - 1
                            : galleryIndex - 1
                        )
                      }
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
                      onClick={() =>
                        setGalleryIndex(
                          galleryIndex === property.gallery.length - 1
                            ? 0
                            : galleryIndex + 1
                        )
                      }
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {property.gallery.map((_, i) => (
                        <button
                          key={i}
                          className={`w-2.5 h-2.5 rounded-full transition-colors ${
                            i === galleryIndex
                              ? "bg-white"
                              : "bg-white/40 hover:bg-white/60"
                          }`}
                          onClick={() => setGalleryIndex(i)}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
              {/* Thumbnail strip */}
              <div className="flex gap-2 p-3 bg-white">
                {property.gallery.map((img, i) => (
                  <button
                    key={i}
                    className={`relative h-16 w-24 rounded-lg overflow-hidden border-2 transition-all ${
                      i === galleryIndex
                        ? "border-vibrant-orange"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                    onClick={() => setGalleryIndex(i)}
                  >
                    <Image
                      src={img}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Title + Tags */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                    {property.name}
                  </h1>
                  <div className="flex items-center gap-2 text-gray-500">
                    <MapPin className="h-4 w-4" />
                    <span>{property.address}</span>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-4">
                  <div className="flex items-center gap-1 text-crimson-red font-bold text-2xl">
                    <Flame className="h-5 w-5" />
                    {property.apy}% APY
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">预期年化收益</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {property.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="bg-orange-50 text-vibrant-orange border-orange-100"
                  >
                    {tag}
                  </Badge>
                ))}
                <Badge variant="secondary" className="bg-blue-50 text-blue-600 border-blue-100">
                  {property.property_type}
                </Badge>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-3">房产描述</h2>
              <p className="text-gray-600 leading-relaxed">
                {property.description}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                {property.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                    {h}
                  </div>
                ))}
              </div>
            </div>

            {/* Property Specs */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">房产信息</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-5 gap-x-8">
                <InfoRow icon={Home} label="物业类型" value={property.property_type} />
                <InfoRow icon={BedDouble} label="卧室" value={`${property.bedrooms} 间`} />
                <InfoRow icon={Bath} label="卫生间" value={`${property.bathrooms} 间`} />
                <InfoRow icon={Maximize} label="建筑面积" value={`${property.sqft.toLocaleString()} sqft`} />
                {property.lot_size > 0 && (
                  <InfoRow icon={Ruler} label="占地面积" value={`${property.lot_size.toLocaleString()} sqft`} />
                )}
                <InfoRow icon={Calendar} label="建造年份" value={`${property.year_built} 年`} />
              </div>
            </div>

            {/* Valuation */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">
                  智能资产评估
                </h2>
                <span className="text-xs text-gray-400">
                  评估机构: {property.valuation.appraiser}
                </span>
              </div>

              <div className="space-y-3">
                <ValuationRow label="土地价值" value={property.valuation.land_value} total={property.valuation.assessed_total} />
                <ValuationRow label="建筑价值" value={property.valuation.building_value} total={property.valuation.assessed_total} />
                <ValuationRow label="改良/装修价值" value={property.valuation.improvement_value} total={property.valuation.assessed_total} />
                <ValuationRow label="市场增值溢价" value={property.valuation.market_appreciation} total={property.valuation.assessed_total} />
                <Separator />
                <div className="flex items-center justify-between py-1">
                  <span className="font-bold text-gray-900">评估总价</span>
                  <span className="font-bold text-xl text-vibrant-orange">
                    {formatCurrency(property.valuation.assessed_total)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">代币化份数</span>
                  <span className="font-semibold text-gray-700">
                    {property.total_tokens.toLocaleString()} 份 × {formatCurrency(property.token_price)}/份
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  评估日期: {property.valuation.valuation_date} · 下次评估: 每年复评
                </p>
              </div>
            </div>

            {/* Rental Analysis */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                租金收益分析
              </h2>
              <div className="space-y-3">
                <RentRow label="月租金收入 (毛)" value={property.rental_analysis.gross_rent_monthly} positive />
                <RentRow label="物业管理费 (8%)" value={-property.rental_analysis.property_mgmt_fee} />
                <RentRow label="房屋保险" value={-property.rental_analysis.insurance_monthly} />
                <RentRow label="房产税" value={-property.rental_analysis.property_tax_monthly} />
                <RentRow label="维护/维修储备" value={-property.rental_analysis.maintenance_monthly} />
                <Separator />
                <div className="flex items-center justify-between py-1">
                  <span className="font-bold text-gray-900">月净租金收入</span>
                  <span className="font-bold text-lg text-green-600">
                    {formatCurrency(property.rental_analysis.net_rent_monthly)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">年净租金收入</span>
                  <span className="font-semibold text-green-600">
                    {formatCurrency(property.rental_analysis.net_rent_monthly * 12)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">资本化率 (Cap Rate)</span>
                  <span className="font-semibold text-gray-700">{capRate}%</span>
                </div>
              </div>
            </div>

            {/* Token / Blockchain Details */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                代币与区块链信息
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-gray-400 mb-1">代币标准</p>
                  <p className="font-semibold text-gray-900">{property.token_details.token_standard}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-gray-400 mb-1">区块链网络</p>
                  <p className="font-semibold text-gray-900">{property.token_details.blockchain}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-gray-400 mb-1">合约地址</p>
                  <a
                    href={`https://gnosisscan.io/address/${property.token_details.contract_address}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-vibrant-orange hover:underline flex items-center gap-1"
                  >
                    {property.token_details.contract_address.slice(0, 6)}...{property.token_details.contract_address.slice(-4)}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-gray-400 mb-1">租金开始日期</p>
                  <p className="font-semibold text-gray-900">{property.token_details.rent_start_date}</p>
                </div>
              </div>
            </div>

            {/* Documents */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">相关文档</h2>
              <div className="space-y-2">
                {[
                  "房产评估报告 (Appraisal Report)",
                  "产权调查报告 (Title Search)",
                  "租赁合同 (Lease Agreement)",
                  "法律意见书 (Legal Opinion)",
                  "代币发行文件 (Token Offering Document)",
                ].map((doc) => (
                  <button
                    key={doc}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-left group"
                  >
                    <FileText className="h-5 w-5 text-gray-400 group-hover:text-vibrant-orange transition-colors" />
                    <span className="text-sm text-gray-700 group-hover:text-gray-900">
                      {doc}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-gray-300 ml-auto" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Sticky Purchase Panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* Purchase Card */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-lg overflow-hidden">
                {/* Countdown header */}
                <div className="bg-gradient-to-r from-vibrant-orange to-crimson-red p-4 text-white">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">特惠认购倒计时</span>
                    <Clock className="h-4 w-4" />
                  </div>
                  <div className="flex gap-3">
                    <TimeBox value={countdown.days} label="天" />
                    <TimeBox value={countdown.hours} label="时" />
                    <TimeBox value={countdown.minutes} label="分" />
                    <TimeBox value={countdown.seconds} label="秒" />
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  {/* Price */}
                  <div className="text-center">
                    <p className="text-sm text-gray-500">每份代币价格</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                      {formatCurrency(property.token_price)}
                      <span className="text-sm font-normal text-gray-400">
                        {" "}/份
                      </span>
                    </p>
                  </div>

                  {/* Progress */}
                  <div>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-gray-500">募集进度</span>
                      <span className="font-bold text-crimson-red">
                        {soldPercent}%
                      </span>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-vibrant-orange to-crimson-red"
                        initial={{ width: 0 }}
                        animate={{ width: `${soldPercent}%` }}
                        transition={{ duration: 1.5 }}
                      />
                    </div>
                    <div className="flex justify-between mt-1.5 text-xs text-gray-400">
                      <span>
                        已售 {property.sold_tokens.toLocaleString()} 份
                      </span>
                      <span>
                        共 {property.total_tokens.toLocaleString()} 份
                      </span>
                    </div>
                    <p className="text-xs text-crimson-red font-medium mt-2 flex items-center gap-1">
                      <Flame className="h-3 w-3" />
                      仅剩 {remaining.toLocaleString()} 份可认购！
                    </p>
                  </div>

                  <Separator />

                  {/* Quantity */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      购买份数
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                        onClick={() =>
                          setQuantity(Math.max(1, quantity - 1))
                        }
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <input
                        type="number"
                        value={quantity}
                        onChange={(e) =>
                          setQuantity(
                            Math.max(1, parseInt(e.target.value) || 1)
                          )
                        }
                        className="flex-1 text-center border rounded-lg py-2 text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-vibrant-orange/30"
                        min={1}
                        max={remaining}
                      />
                      <button
                        className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                        onClick={() =>
                          setQuantity(Math.min(remaining, quantity + 1))
                        }
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex gap-2 mt-2">
                      {[1, 5, 10, 50, 100].map((n) => (
                        <button
                          key={n}
                          className={`flex-1 py-1.5 text-xs rounded-lg border transition-colors ${
                            quantity === n
                              ? "bg-vibrant-orange text-white border-vibrant-orange"
                              : "bg-gray-50 text-gray-600 border-gray-200 hover:border-vibrant-orange"
                          }`}
                          onClick={() => setQuantity(n)}
                        >
                          {n}份
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Investment summary */}
                  <div className="bg-gray-50 rounded-xl p-4 space-y-2.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">投资总额</span>
                      <span className="font-bold text-lg text-gray-900">
                        {formatCurrency(totalCost)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">获得产权比例</span>
                      <span className="font-semibold text-vibrant-orange">
                        {ownershipPercent}%
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">预计每月租金</span>
                      <span className="font-semibold text-green-600">
                        ${monthlyIncome}
                      </span>
                    </div>
                    <Separator className="bg-gray-200" />
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">5年后资产总值</span>
                      <span className="font-semibold text-gray-700">
                        {formatCurrency(roi5yr.totalValueAfterYears)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">10年后资产总值</span>
                      <span className="font-semibold text-vibrant-orange">
                        {formatCurrency(roi10yr.totalValueAfterYears)}
                      </span>
                    </div>
                  </div>

                  {/* Purchase button */}
                  <AnimatePresence mode="wait">
                    {purchaseStep === "idle" && (
                      <motion.div
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <Button
                          className="w-full bg-vibrant-orange hover:bg-vibrant-orange-dark text-white py-6 text-lg font-bold rounded-xl shadow-lg shadow-vibrant-orange/20"
                          onClick={handlePurchase}
                        >
                          立即购买 {formatCurrency(totalCost)}
                        </Button>
                      </motion.div>
                    )}
                    {purchaseStep === "confirming" && (
                      <motion.div
                        key="confirming"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="space-y-3"
                      >
                        <div className="bg-orange-50 border border-orange-100 rounded-xl p-3 text-sm text-orange-800 flex items-start gap-2">
                          <Lock className="h-4 w-4 mt-0.5 shrink-0" />
                          <span>
                            您正在锁定该房产{" "}
                            <strong>{ownershipPercent}%</strong> 的永久所有权。
                            购买后每月将自动获得对应比例的租金分红。
                          </span>
                        </div>
                        <Button
                          className="w-full bg-crimson-red hover:bg-crimson-red-dark text-white py-6 text-lg font-bold rounded-xl"
                          onClick={confirmPurchase}
                        >
                          确认购买
                        </Button>
                        <Button
                          variant="ghost"
                          className="w-full"
                          onClick={() => setPurchaseStep("idle")}
                        >
                          取消
                        </Button>
                      </motion.div>
                    )}
                    {purchaseStep === "success" && (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-4"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", delay: 0.1 }}
                        >
                          <CheckCircle className="h-14 w-14 text-green-500 mx-auto" />
                        </motion.div>
                        <h3 className="text-lg font-bold mt-3">购买成功！</h3>
                        <p className="text-sm text-gray-500 mt-1">
                          您已获得 {property.name} {ownershipPercent}% 的产权份额
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400">
                    <Shield className="h-3.5 w-3.5" />
                    <span>交易由智能合约保障，资金安全可靠</span>
                  </div>
                </div>
              </div>

              {/* Key metrics card */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-vibrant-orange" />
                  核心投资指标
                </h3>
                <div className="space-y-3">
                  <MetricRow label="年化收益 (APY)" value={`${property.apy}%`} highlight />
                  <MetricRow label="资本化率 (Cap Rate)" value={`${capRate}%`} />
                  <MetricRow label="每份月收益" value={`$${(property.rental_analysis.net_rent_monthly / property.total_tokens).toFixed(4)}`} />
                  <MetricRow label="房产总价值" value={formatCurrency(property.total_value)} />
                  <MetricRow label="年净租金收入" value={formatCurrency(property.rental_analysis.net_rent_monthly * 12)} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <Icon className="h-4 w-4 text-gray-400" />
      <div>
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-sm font-semibold text-gray-900">{value}</p>
      </div>
    </div>
  );
}

function ValuationRow({
  label,
  value,
  total,
}: {
  label: string;
  value: number;
  total: number;
}) {
  const pct = ((value / total) * 100).toFixed(0);
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3 flex-1">
        <span className="text-sm text-gray-600">{label}</span>
        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden max-w-32">
          <div
            className="h-full bg-vibrant-orange/30 rounded-full"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <div className="text-right">
        <span className="text-sm font-semibold text-gray-900">
          {formatCurrency(value)}
        </span>
        <span className="text-xs text-gray-400 ml-1">({pct}%)</span>
      </div>
    </div>
  );
}

function RentRow({
  label,
  value,
  positive,
}: {
  label: string;
  value: number;
  positive?: boolean;
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-gray-600">{label}</span>
      <span
        className={`font-medium ${
          positive ? "text-green-600" : "text-red-500"
        }`}
      >
        {value >= 0 ? "+" : "−"} {formatCurrency(Math.abs(value))}
      </span>
    </div>
  );
}

function TimeBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="bg-white/20 rounded-lg px-3 py-2 text-center min-w-12">
      <p className="text-xl font-bold">{String(value).padStart(2, "0")}</p>
      <p className="text-xs opacity-80">{label}</p>
    </div>
  );
}

function MetricRow({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-500">{label}</span>
      <span
        className={`text-sm font-semibold ${
          highlight ? "text-crimson-red text-base" : "text-gray-900"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function PropertySkeleton() {
  return (
    <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-pulse">
          <div className="lg:col-span-2 space-y-6">
            <div className="h-96 bg-gray-200 rounded-2xl" />
            <div className="h-32 bg-gray-200 rounded-2xl" />
            <div className="h-48 bg-gray-200 rounded-2xl" />
          </div>
          <div>
            <div className="h-[500px] bg-gray-200 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
