'use client'

import { useWerewolfStore } from '@/lib/werewolf/store'
import { GAME_CONFIGS, countRoles } from '@/lib/werewolf/configs'
import { ROLES } from '@/lib/werewolf/roles'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Check, Users, Zap, Crown, Flame } from 'lucide-react'
import { useState } from 'react'

const DIFFICULTY_ICON = {
  easy: Zap,
  normal: Crown,
  hard: Flame,
}

const DIFFICULTY_LABEL = {
  easy: '入门',
  normal: '标准',
  hard: '进阶',
}

export function SetupScreen() {
  const goToMenu = useWerewolfStore((s) => s.goToMenu)
  const startGame = useWerewolfStore((s) => s.startGame)
  const [selectedId, setSelectedId] = useState<string>('standard')

  const selected = GAME_CONFIGS.find((c) => c.id === selectedId)!

  return (
    <div className="relative min-h-screen w-full flex flex-col starry-bg overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: 'url(/werewolf/menu-bg.png)' }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />

      <div className="relative z-10 flex flex-col min-h-screen w-full safe-top safe-bottom">
        {/* 顶部导航 */}
        <header className="flex items-center justify-between px-4 py-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={goToMenu}
            className="rounded-full glass-card text-amber-100 hover:bg-amber-200/10"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-bold text-amber-100">选择对局配置</h1>
          <div className="w-10" />
        </header>

        {/* 套餐卡片列表 */}
        <div className="flex-1 overflow-y-auto px-4 pb-4 scrollbar-thin">
          <div className="space-y-3">
            {GAME_CONFIGS.map((config) => {
              const isSelected = config.id === selectedId
              const counts = countRoles(config.roles as string[])
              const DiffIcon = DIFFICULTY_ICON[config.difficulty]
              return (
                <button
                  key={config.id}
                  onClick={() => setSelectedId(config.id)}
                  className={`w-full text-left rounded-3xl p-4 transition-all active:scale-[0.98] ${
                    isSelected
                      ? 'glass-card-strong selected-ring'
                      : 'glass-card hover:bg-amber-200/5'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-lg font-bold text-amber-100">{config.name}</h3>
                        <Badge
                          variant="secondary"
                          className="bg-amber-400/15 text-amber-200 border-amber-300/20 text-xs"
                        >
                          <Users className="w-3 h-3 mr-1" />
                          {config.playerCount}人
                        </Badge>
                        <Badge
                          variant="outline"
                          className="border-amber-300/30 text-amber-200/80 text-xs"
                        >
                          <DiffIcon className="w-3 h-3 mr-1" />
                          {DIFFICULTY_LABEL[config.difficulty]}
                        </Badge>
                        {config.badge && (
                          <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 text-amber-950 text-xs border-0">
                            {config.badge}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-amber-100/60 mt-1.5">{config.description}</p>

                      {/* 角色构成 */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {Object.entries(counts).map(([role, count]) => {
                          const r = ROLES[role as keyof typeof ROLES]
                          return (
                            <div
                              key={role}
                              className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-gradient-to-r ${r.color} bg-opacity-20`}
                            >
                              <span className="opacity-90">{r.emoji}</span>
                              <span className="text-white/95 font-medium">{r.name}</span>
                              <span className="text-white/70">×{count}</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                    <div
                      className={`shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-amber-400 border-amber-300'
                          : 'border-amber-200/30'
                      }`}
                    >
                      {isSelected && <Check className="w-4 h-4 text-amber-950" strokeWidth={3} />}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* 选中套餐的角色详情 */}
          <div className="mt-4 glass-card rounded-3xl p-4">
            <h4 className="text-sm font-bold text-amber-200 mb-3 flex items-center gap-1.5">
              <span className="text-base">{selected.name}</span>
              <span className="text-amber-100/50 font-normal text-xs">· 角色一览</span>
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {selected.roles.map((role, i) => {
                const r = ROLES[role]
                return (
                  <div
                    key={i}
                    className="flex items-center gap-2 p-2 rounded-xl bg-amber-200/5"
                  >
                    <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${r.color} flex items-center justify-center text-lg shrink-0`}>
                      {r.emoji}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-amber-100">{r.name}</div>
                      <div className="text-[10px] text-amber-100/50 truncate">
                        {r.faction === 'wolf' ? '狼人阵营' : r.category === 'god' ? '神职' : '平民'}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* 底部开始按钮 */}
        <footer className="px-4 pt-3 pb-4 border-t border-amber-200/10 glass-card-strong">
          <Button
            onClick={() => startGame(selected)}
            size="lg"
            className="w-full h-14 text-base font-bold rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-amber-950 shadow-lg shadow-amber-500/30 active:scale-95 transition-all"
          >
            <Users className="w-4 h-4 mr-2" />
            开始 {selected.name} · {selected.playerCount}人局
          </Button>
        </footer>
      </div>
    </div>
  )
}
