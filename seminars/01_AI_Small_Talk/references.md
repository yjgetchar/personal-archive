# AI Small Talk — 참고 자료 및 팩트체크 출처 (`references.md`)

## 1. Opening & AI 속도 지표
- **The Last Boring Slide (공식 데모)**: [thelastboringslide.com](https://thelastboringslide.com/)
- **원본 Claude Artifact (`@fluxxrider`)**: [claude.ai/artifact/Cy2d8Vn63CnzCtonA1LSah](https://claude.ai/artifact/Cy2d8Vn63CnzCtonA1LSah)
- **METR — Measuring AI Ability to Complete Long Tasks (Time Horizon 1.1 / TH2)**: [metr.org](https://metr.org/)
  - 2019–2024 50%-성공 자율 작업 지평 2배 주기 약 7개월(212일) → 2024–2026 최신 프론티어 모델 약 4개월(110~130일)로 가속.

## 2. 2026년 3대 충격 팩트체크
- **밀레니엄 난제 (Navier-Stokes & Riemann Hypothesis, 2026.09–11)**:
  - OpenAI 내부 10,000 에이전트 스웜 × 88시간 병렬 탐색 기반 나비에-스토크스 유한 시간 특이점 증명 및 Lean 형식화 발표 (2026.09) 및 연구자 우선권 논의.
  - Levent Alpöge × Anthropic Claude 협업 리만 가설 Lean/Mathlib 형식화 돌파구 (2026 하반기).
  - **팩트체크 기준**: [Clay Mathematics Institute](https://www.claymath.org/) 공식 밀레니엄 상금 확정은 학술지 게재 후 **2년의 동료 검증 기간**이 필요하므로, 발표 시 "공식 상금 확정"이 아닌 **"기계 검증(Lean) 가능한 형식 증명 돌파구"**로 정확히 표현합니다.
- **다트머스 수학과 PhD 모집 중단 (2026.11)**:
  - Dartmouth College Guarini School of Graduate and Advanced Studies, 2027–2028 학년도 수학과 박사 신입생 모집 중단 발표 (64년 전통, $50M 대학 예산 감축 및 학과 재검토와 AI 수학 연구 패러다임 변화가 맞물려 큰 반향; 재학생 지원 유지).
- **로렌 탄(Lauren Tan, `@poteto`) & `pstack`**:
  - React Core · Cursor · SpaceX(Grok Bot) 엔지니어. 월 2,500~3,000 PR(가드닝·리팩터링·버그 수정 포함) 워크플로우, "소프트웨어 공장이 아닌 미슐랭 주방" 메타포, `pstack` (`/poteto-mode`)의 3대 원칙(`Laziness Protocol`, `Attack the Premise`, `Prove It Works / Corrections as Code`).

## 3. AI 엔지니어링 5단계 · 하네스 실증 · MCP/SKILL/HARNESS
- **Anthropic Engineering Official Guides**:
  - [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
  - [Effective Context Engineering for AI Agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
  - [Demystifying Evals for AI Agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
- **Harness Engineering 벤치마크 & Harness Decay / Tax**:
  - LangChain TerminalBench 2.0 실험: 고정 모델(`gpt-5.2-codex`)에서 시스템 프롬프트·도구·미들웨어 훅·Trace Analyzer Skill 개선만으로 **52.8% → 66.5%(+13.7%p)** 향상.
  - Stanford/Tsinghua 하네스 비교 연구(동일 모델 최대 6× 성능 스윙) 및 HarnessTax 연구(과잉 래퍼 시 최대 5× 토큰 비용 격차 → Anthropic **Build to Delete** 원칙).
- **Model Context Protocol (MCP)**: [modelcontextprotocol.io](https://modelcontextprotocol.io/) (JSON-RPC over `stdio`/HTTP 개방형 표준).
