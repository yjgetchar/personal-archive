# AI Small Talk — 참고 자료 및 팩트체크 출처 (`references.md`)

## 1. Opening Demo
- **The Last Boring Slide**: [thelastboringslide.com](https://thelastboringslide.com/)
- **원본 Claude Artifact (`@fluxxrider`)**: [claude.ai/artifact/Cy2d8Vn63CnzCtonA1LSah](https://claude.ai/artifact/Cy2d8Vn63CnzCtonA1LSah)

## 2. 2026 수학계 돌파구 · 테렌스 타오 · 다트머스 (팩트체크 완료)
- **나비에-스토크스 (OpenAI, 2026.09)**: 내부 미공개 프론티어 모델 + 에이전트 스웜(약 88시간)으로 매끄러운 외력(smooth external force) 조건 3D 특이점 증명 및 Lean 형식화 공개(해당 외력 변형으로 $1M 상금 직접 청구 X, Tristan Buckmaster·Levent Alpöge 관련 우선권 논의 촉발).
- **리만 가설 / 일반화 리만 가설 GRH (Anthropic Claude × Levent Alpöge, 2026.11)**: 수백만 줄 규모의 Lean 형식 증명 라이브러리 공개(Anthropic Luke Sernau 최적화). **2026년 11월 21일** 독립 Lean/Mathlib 커뮤니티(MIT·옥스퍼드·임페리얼대 등)가 복수 독립 커널 검증기(`con-leche`, `con-ron`)로 검증 통과 확인.
- **클레이 수학연구소(CMI) 공식 기준**: [claymath.org](https://www.claymath.org/) — 두 문제 모두 현재 공식 상태는 **Active**. 공식 상금 확정에는 학술지 게재 및 **2년 의무 동료 검증 대기 기간**이 필요.
- **테렌스 타오(Terence Tao) & 에르되시(Erdős) 문제**: AI+Lean의 대량 증명 생산에 대해 “증명 희소성(Proof Scarcity) → 증명 과잉(Proof Abundance)”, 인간이 수백만 줄 Lean 코드를 직관적으로 소화하지 못하는 **“이해의 위기(Digestion Problem)”**와 연구자·학생의 낙담을 경고하며 **Math 2.0(질문·개념 이해·해석 중심)**으로의 전환을 강조.
- **다트머스 수학과 PhD 모집 중단 (2026.11)**: Dartmouth Guarini School(학장 Carrie Colla)이 64년 전통(연 7~9명)의 수학과 박사 2027–28 신입생 모집 일시 중단 발표. 공식 사유는 학과 내부 재검토 및 $50M 예산 절감 기조(재학생 지원 유지)이며, AI만 명시하진 않았으나 1956년 AI 발상지 상징성과 맞물려 학계에 큰 반향.

## 3. 로렌 탄(Lauren Tan, `@poteto`) & `pstack` (팩트체크 완료)
- **경력**: 전 React Core 팀(React Compiler) · Cursor → 현 SpaceX(Grokbot / AI 에이전트 인프라) 엔지니어.
- **월 수천 PR의 실제 비중**: 본인 강조에 따르면 **신규 기능(new features)은 20% 미만**, **80%+가 자동화된 버그 수정·성능 튜닝·안정성 폴리싱**.
- **핵심 철학**: 소프트웨어 공장(Factory)이 아닌 **미슐랭 주방(Michelin Kitchen)**, `pstack` (`/poteto-mode`) — `Laziness Protocol`(AI의 지름길·대충 넘어가기 차단), `Attack the Premise`(전제·근본 원인 검증), `Verification over Code Review`(테스트·스크린샷·영상 검증 아티팩트 우선) 및 `Corrections as Code`.

## 4. AI 엔지니어링 5단계 · 하네스 실증 · 핵심 용어 6선
- **Anthropic Engineering**: [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents) · [Effective Context Engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) · [Demystifying Evals](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
- **Harness 실증 & 역설**: LangChain TerminalBench 2.0 고정 모델(`gpt-5.2-codex`) 하네스 튜닝 **52.8% → 66.5%(+13.7%p)**, 동일 모델 최대 6× 성능 스윙, 과잉 래퍼 시 최대 5× **Harness Tax** → **Build to Delete** 원칙.
- **Model Context Protocol (MCP)**: [modelcontextprotocol.io](https://modelcontextprotocol.io/)
