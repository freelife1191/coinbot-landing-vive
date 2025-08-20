"use client";

import { useState, useCallback } from "react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { AnimatedSection } from "@/components/ui/animated-section";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

export function ChartSection() {
  const [tooltipData, setTooltipData] = useState<{
    price: string;
    time: string;
    volume: string;
    profit: string;
    x: number;
    y: number;
  } | null>(null);
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  
  // Chart animation refs
  const [chartRef, isChartVisible] = useIntersectionObserver({
    threshold: 0.3,
    rootMargin: '0px 0px -100px 0px'
  });

  const handleMouseEnter = useCallback((point: any, index: number) => {
    setTooltipData({
      price: point.price,
      time: point.time,
      volume: point.volume,
      profit: point.profit,
      x: point.x,
      y: point.y
    });
    setHoveredPoint(index);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTooltipData(null);
    setHoveredPoint(null);
  }, []);

  return (
    <section className="py-20 px-4 bg-[#111111]">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white font-ria-extrabold">
            실시간 차트 & 분석
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <Card className="bg-[#1a1a1a] border-gray-700 overflow-hidden" ref={chartRef}>
            <CardContent className="p-0">
              {/* Trading Dashboard Header */}
              <div className="bg-[#0f0f0f] p-4 border-b border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">
                          ₿
                        </span>
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">BTC/USDT</h3>
                        <p className="text-gray-400 text-sm">Bitcoin</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-white">
                        <span className="animate-price-up">$115,616.05</span>
                      </p>
                      <p className="text-green-400 text-sm animate-pulse">
                        +2.67% (+$2,847.30)
                      </p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 bg-green-600 hover:bg-green-500 text-white rounded text-sm transition-colors">
                      매수
                    </button>
                    <button className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white rounded text-sm transition-colors">
                      매도
                    </button>
                  </div>
                </div>
              </div>

              {/* Chart Area */}
              <div className="p-4">
                <div className={`h-80 bg-[#0a0a0a] rounded-lg relative overflow-hidden chart-container ${isChartVisible ? 'animate-in' : ''}`}>
                  {/* Chart Grid */}
                  <div className="absolute inset-0">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-full border-t border-gray-800/30"
                        style={{ top: `${(i + 1) * 16.66}%` }}
                      />
                    ))}
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div
                        key={i}
                        className="absolute h-full border-l border-gray-800/30"
                        style={{ left: `${(i + 1) * 12.5}%` }}
                      />
                    ))}
                  </div>

                  {/* Interactive Price Line Chart */}
                  <div className="absolute inset-4 group">
                    <svg className="w-full h-full" viewBox="0 0 650 200">
                      {/* Price line that draws from left to right */}
                      <path
                        d="M 0 190 L 150 170 L 300 140 L 450 90 L 550 50 L 650 25"
                        fill="none"
                        stroke="url(#priceGradient)"
                        strokeWidth="2"
                        className={`transition-all duration-300 group-hover:stroke-[3] group-hover:drop-shadow-[0_0_8px_rgba(16,185,129,0.6)] ${isChartVisible ? 'animate-draw-line' : ''}`}
                        style={{ 
                          strokeDasharray: '800',
                          strokeDashoffset: isChartVisible ? '0' : '800'
                        }}
                      />

                      {/* Gradient fill under the line */}
                      <path
                        d="M 0 190 L 150 170 L 300 140 L 450 90 L 550 50 L 650 25 L 650 200 L 0 200 Z"
                        fill="url(#areaGradient)"
                        className={`transition-all duration-300 group-hover:fill-opacity-80 ${isChartVisible ? 'animate-draw-area' : ''}`}
                        style={{ 
                          opacity: isChartVisible ? 0.2 : 0,
                          clipPath: isChartVisible ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)'
                        }}
                      />

                      {/* Interactive price points */}
                      {[
                        { x: 0, y: 190, price: "97,200", time: "08:30", volume: "1,123 BTC", profit: "+1.2%" },
                        { x: 150, y: 170, price: "101,500", time: "11:00", volume: "2,123 BTC", profit: "+4.4%" },
                        { x: 300, y: 140, price: "108,200", time: "13:30", volume: "3,456 BTC", profit: "+11.3%" },
                        { x: 450, y: 90, price: "120,200", time: "15:30", volume: "6,234 BTC", profit: "+23.7%" },
                        { x: 550, y: 50, price: "145,200", time: "17:30", volume: "10,567 BTC", profit: "+49.4%" },
                        { x: 650, y: 25, price: "155,800", time: "18:30", volume: "12,234 BTC", profit: "+60.3%" },
                      ].map((point, i) => (
                        <g
                          key={i}
                          className={`cursor-pointer ${isChartVisible ? 'animate-point-appear' : ''}`}
                          style={{ 
                            animationDelay: `${i * 0.15}s`
                          }}
                        >
                          {/* Main point circle with hover */}
                          <circle
                            cx={point.x}
                            cy={point.y}
                            r={hoveredPoint === i ? "8" : "6"}
                            fill="#10b981"
                            className="cursor-pointer transition-all duration-300 hover:r-8 hover:drop-shadow-[0_0_12px_rgba(16,185,129,0.8)] animate-pulse"
                            onMouseEnter={() => handleMouseEnter(point, i)}
                            onMouseLeave={handleMouseLeave}
                          />
                          
                          {/* Large hover area around the point */}
                          <circle
                            cx={point.x}
                            cy={point.y}
                            r="25"
                            fill="transparent"
                            className="cursor-pointer"
                            onMouseEnter={() => handleMouseEnter(point, i)}
                            onMouseLeave={handleMouseLeave}
                          />
                          
                          {/* Outer ring on hover */}
                          <circle
                            cx={point.x}
                            cy={point.y}
                            r="8"
                            fill="none"
                            stroke="#10b981"
                            strokeWidth="2"
                            className={`transition-all duration-300 ${hoveredPoint === i ? 'opacity-100' : 'opacity-0'}`}
                          />
                          
                          {/* Price label */}
                          <text
                            x={point.x}
                            y={point.y - 10}
                            fill="#10b981"
                            fontSize={hoveredPoint === i ? "12" : "10"}
                            textAnchor="middle"
                            className={`font-semibold transition-all duration-300 ${hoveredPoint === i ? 'font-bold drop-shadow-[0_0_4px_rgba(16,185,129,0.8)]' : ''}`}
                          >
                            ${point.price}
                          </text>
                          
                          {/* Time label (appears on hover) */}
                          <text
                            x={point.x}
                            y={point.y + 20}
                            fill="#6b7280"
                            fontSize="8"
                            textAnchor="middle"
                            className={`font-medium transition-all duration-300 ${hoveredPoint === i ? 'opacity-100 animate-fade-in' : 'opacity-0'}`}
                          >
                            {point.time}
                          </text>
                        </g>
                      ))}

                      {/* Tooltip */}
                      {tooltipData && (
                        <g>
                          {/* Tooltip hover area */}
                          <rect
                            x={tooltipData.x > 500 ? tooltipData.x - 155 : Math.min(tooltipData.x + 15, 500)}
                            y={Math.max(tooltipData.y - 90, 10)}
                            width="140"
                            height="100"
                            fill="transparent"
                            onMouseEnter={() => handleMouseEnter(tooltipData, 0)}
                            onMouseLeave={handleMouseLeave}
                          />
                          
                          {/* Tooltip background */}
                          <rect
                            x={tooltipData.x > 500 ? tooltipData.x - 155 : Math.min(tooltipData.x + 15, 500)}
                            y={Math.max(tooltipData.y - 90, 10)}
                            width="140"
                            height="100"
                            rx="8"
                            fill="#1f2937"
                            stroke="#374151"
                            strokeWidth="1"
                            className="drop-shadow-lg"
                          />
                          
                          {/* Tooltip content */}
                          <text
                            x={tooltipData.x > 500 ? tooltipData.x - 145 : Math.min(tooltipData.x + 25, 515)}
                            y={Math.max(tooltipData.y - 75, 25)}
                            fill="#10b981"
                            fontSize="12"
                            fontWeight="bold"
                          >
                            ${tooltipData.price}
                          </text>
                          
                          <text
                            x={tooltipData.x > 500 ? tooltipData.x - 145 : Math.min(tooltipData.x + 25, 515)}
                            y={Math.max(tooltipData.y - 60, 40)}
                            fill="#9ca3af"
                            fontSize="10"
                          >
                            {tooltipData.time}
                          </text>
                          
                          <text
                            x={tooltipData.x > 500 ? tooltipData.x - 145 : Math.min(tooltipData.x + 25, 515)}
                            y={Math.max(tooltipData.y - 45, 55)}
                            fill="#9ca3af"
                            fontSize="10"
                          >
                            거래량: {tooltipData.volume}
                          </text>
                          
                          <text
                            x={tooltipData.x > 500 ? tooltipData.x - 145 : Math.min(tooltipData.x + 25, 515)}
                            y={Math.max(tooltipData.y - 30, 70)}
                            fill={tooltipData.profit.startsWith('+') ? "#10b981" : "#ef4444"}
                            fontSize="10"
                            fontWeight="bold"
                          >
                            수익률: {tooltipData.profit}
                          </text>
                        </g>
                      )}

                      {/* Gradients */}
                      <defs>
                        <linearGradient
                          id="priceGradient"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor="#ef4444" />
                          <stop offset="50%" stopColor="#f59e0b" />
                          <stop offset="100%" stopColor="#10b981" />
                        </linearGradient>
                        <linearGradient
                          id="areaGradient"
                          x1="0%"
                          y1="0%"
                          x2="0%"
                          y2="100%"
                        >
                          <stop
                            offset="0%"
                            stopColor="#10b981"
                            stopOpacity="0.3"
                          />
                          <stop
                            offset="100%"
                            stopColor="#10b981"
                            stopOpacity="0.05"
                          />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>

                  {/* Price Labels */}
                  <div className="absolute right-2 top-0 h-full flex flex-col justify-between py-4">
                    {[
                      "116,000",
                      "114,000",
                      "112,000",
                      "110,000",
                      "108,000",
                      "106,000",
                    ].map((price, i) => (
                      <span
                        key={i}
                        className="text-gray-400 text-xs animate-fade-in"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      >
                        ${price}
                      </span>
                    ))}
                  </div>

                  {/* Time Labels */}
                  <div className="absolute bottom-2 left-4 right-16 flex justify-between">
                    {[
                      "08:30",
                      "11:00",
                      "13:30",
                      "15:30",
                      "17:30",
                      "18:30",
                    ].map((time, i) => (
                      <span
                        key={i}
                        className="text-gray-400 text-xs animate-fade-in"
                        style={{ animationDelay: `${i * 0.3}s` }}
                      >
                        {time}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Animated Volume Chart */}
                <div className="mt-4 h-20 bg-[#0a0a0a] rounded-lg relative overflow-hidden">
                  <div className="absolute inset-2 flex items-end justify-between gap-0.5">
                    {[
                      // 초기: 상승 연속 (1-5)
                      { height: 20, isGreen: true },
                      { height: 35, isGreen: true },
                      { height: 45, isGreen: true },
                      { height: 55, isGreen: true },
                      { height: 65, isGreen: true },
                      
                      // 중간: 하락 연속 (6-10)
                      { height: 50, isGreen: false },
                      { height: 40, isGreen: false },
                      { height: 30, isGreen: false },
                      { height: 25, isGreen: false },
                      { height: 35, isGreen: false },
                      
                      // 중후반: 랜덤 패턴 (11-18)
                      { height: 45, isGreen: true },
                      { height: 30, isGreen: false },
                      { height: 60, isGreen: true },
                      { height: 40, isGreen: false },
                      { height: 70, isGreen: true },
                      { height: 55, isGreen: true },
                      { height: 35, isGreen: false },
                      { height: 65, isGreen: true },
                      
                      // 후반: 상승 몰림, 하락 적음 (19-24)
                      { height: 75, isGreen: true },
                      { height: 85, isGreen: true },
                      { height: 45, isGreen: false },
                      { height: 90, isGreen: true },
                      { height: 95, isGreen: true },
                      { height: 30, isGreen: false },
                    ].map((bar, i) => (
                      <div
                        key={i}
                        className={`w-2 ${
                          bar.isGreen ? "bg-red-400/70" : "bg-green-400/70"
                        } ${isChartVisible ? 'animate-volume-bar-draw' : ''}`}
                        style={{
                          '--target-height': `${bar.height}%`,
                          height: '0%',
                          transformOrigin: 'bottom',
                          animationDelay: `${0.1 + i * 0.03}s`
                        } as React.CSSProperties}
                      />
                    ))}
                  </div>
                  <div className="absolute bottom-1 left-2">
                    <span className="text-gray-400 text-xs">거래량</span>
                  </div>
                </div>

                {/* Trading Stats with animated counters */}
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-[#0f0f0f] p-3 rounded-lg">
                    <p className="text-gray-400 text-sm">24h 고가</p>
                    <p className="text-white font-semibold">
                      <span className="animate-counter" data-target="118575">
                        $118,575.00
                      </span>
                    </p>
                  </div>
                  <div className="bg-[#0f0f0f] p-3 rounded-lg">
                    <p className="text-gray-400 text-sm">24h 저가</p>
                    <p className="text-white font-semibold">
                      <span className="animate-counter" data-target="114640">
                        $114,640.14
                      </span>
                    </p>
                  </div>
                  <div className="bg-[#0f0f0f] p-3 rounded-lg">
                    <p className="text-gray-400 text-sm">24h 거래량</p>
                    <p className="text-white font-semibold">
                      <span className="animate-counter" data-target="15640">
                        15,640.29 BTC
                      </span>
                    </p>
                  </div>
                  <div className="bg-[#0f0f0f] p-3 rounded-lg">
                    <p className="text-gray-400 text-sm">시가총액</p>
                    <p className="text-white font-semibold">
                      <span
                        className="animate-counter"
                        data-target="1814225875701"
                      >
                        $1.81T
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Technical Indicators */}
              <div className="bg-[#0f0f0f] p-4 border-t border-gray-700">
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400 text-sm">RSI(14):</span>
                    <span className="text-yellow-400 font-semibold">
                      67.8
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400 text-sm">MACD:</span>
                    <span className="text-green-400 font-semibold">
                      +234.5
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400 text-sm">
                      김치 프리미엄:
                    </span>
                    <span className="text-blue-400 font-semibold">+1.2%</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400 text-sm">
                      Fear & Greed:
                    </span>
                    <span className="text-orange-400 font-semibold">
                      72 (탐욕)
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  );
}
