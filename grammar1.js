// 문법 장 (앞부분). 형식은 app.js의 parse가 읽습니다.
// # 묶음 이름 / @ id | 제목 | 목차 번호 / p 개념 / e 예문 | 해석 / q 문장 | 정답/오답/오답 | 해설
// 목차 번호: U 구문 Unit, F 구문 Further Study, H 문법 Chapter.항목
const GRAMMAR1 = `
# 1. 문장의 뼈대
@ xa1 | 주어와 동사 | U1 H1.1 H1.3
p 영어 문장에는 주어 하나와 동사 하나가 꼭 있어요. 주어 자리에는 명사나 대명사가, 동사 자리에는 (조동사 +) 동사가 와요. to나 -ing만으로는 동사가 될 수 없어요.
e *Prices* *rose*. | 가격이 올랐다. (주어 + 동사)
e *The meeting* *will start* soon. | 회의가 곧 시작될 것이다.
q The ___ arrived this morning. | shipment/ship/shipped | The 뒤 주어 자리 → 명사. 배송품이 오늘 아침 도착했다.
q The train ___ at noon. | leaves/leaving/to leave | 문장에 동사가 없으니 동사가 필요해요. 기차는 정오에 떠난다.
q ___ of the bridge was delayed. | Construction/Construct/Constructed | 주어 자리 → 명사. 다리 건설이 지연되었다.
q The manager ___ next month. | will retire/retiring/to retire | 동사 자리 → 조동사 + 동사. 관리자는 다음 달 은퇴한다.
@ xa2 | 부사가 꼭 필요한 문장 | U2 F1
p be, live, stay, last 같은 동사는 "어디에, 얼마나"가 있어야 뜻이 완성돼요. 그리고 this week, every day, last year처럼 시간을 말하는 명사는 전치사 없이 부사처럼 써요.
e The sale lasts *three days*. | 세일은 3일 동안 이어진다.
e We met *last week*. (in last week 아님) | 우리는 지난주에 만났다.
q The files are ___. | in the drawer/drawer/the drawer | be 뒤에 장소가 필요해요. 파일은 서랍 안에 있다.
q Our team meets ___. | every Monday/on every Monday/in every Monday | every 앞에는 전치사를 쓰지 않아요. 매주 월요일에 모인다.
q She visited the factory ___. | last month/in last month/at last month | last 앞에는 전치사를 쓰지 않아요. 지난달에 방문했다.
q Mr. Oh lives ___. | in Daegu/Daegu/to Daegu | live + in + 도시. 오 씨는 대구에 산다.
@ xa3 | 주어를 설명하는 보어 | U3 U21 H2.3 H2.4
p be, become, remain, seem, look, sound 뒤에는 주어를 설명하는 말(보어)이 와요. 주어의 상태면 형용사, 주어와 같은 것이면 명사예요. 부사는 올 수 없어요.
e The room looks *clean*. (cleanly 아님) | 방이 깨끗해 보인다.
e Ms. Yu became *a manager*. | 유 씨는 관리자가 되었다. (유 씨 = 관리자)
q The prices remain ___. | stable/stably/stability | remain + 형용사. 가격이 안정적으로 유지된다.
q Mr. Bae became the ___ of the team. | leader/leading/led | 배 씨 = 팀장 → 명사. 배 씨는 팀장이 되었다.
q The new plan sounds ___. | good/goodness/well | sound + 형용사. 새 계획은 좋게 들린다.
q His job is ___ new workers. | to train/train/trained | "~하는 것"이라는 보어 → to 동사. 그의 일은 새 직원을 교육하는 것이다.
@ xa4 | 끼어든 말 걷어 내기 | F2 H2.5 H2.6
p 주어와 동사 사이에 긴 말이 끼어도 뼈대는 그대로예요. 전치사구, 형용사구, 관계사절은 괄호로 묶고 진짜 동사를 찾으세요. 거품이 "구"면 전치사가, "절"(주어+동사)이면 접속사가 이끌어요.
e The boxes *(on the table)* are empty. | 탁자 위의 상자들은 비어 있다.
e a room *full of books* | 책으로 가득한 방 (형용사구가 뒤에서 꾸밈)
q The man in the blue suit ___ our director. | is/are/being | (in the blue suit)을 빼면 The man is. 파란 정장을 입은 남자가 이사다.
q Employees ___ for overtime must sign here. | eligible/eligibly/are eligible | 진짜 동사는 must sign. 형용사구가 뒤에서 꾸며요. 초과 근무 자격이 있는 직원은 여기 서명해야 한다.
q The shop opened late ___ the storm. | due to/because/although | 뒤에 명사만 → 전치사. 폭풍 때문에 늦게 열었다.
q The list of new products ___ on our Web site. | is/are/being | 진짜 주어는 list. 신제품 목록은 웹사이트에 있다.
@ xa5 | 목적어가 바로 오는 동사 | U4 U7 H2.1 H3.3
p 동사 뒤 목적어 자리에는 명사, 대명사(me, him), -ing 같은 명사 노릇을 하는 말이 와요. discuss, attend, contact, approach, enter, reach 뒤에는 전치사 없이 바로 목적어가 와요. 반대로 respond to, listen to, wait for, arrive at은 전치사가 필요해요. put은 "무엇을 + 어디에"가 모두 필요해요.
e *discuss* the plan (discuss about 아님) | 계획을 논의하다
e *respond to* the email | 이메일에 답하다
q We will ___ the budget tomorrow. | discuss/discuss about/talk | discuss + 목적어. 내일 예산을 논의할 것이다.
q Please ___ our office for details. | contact/contact to/contact with | contact + 목적어. 자세한 것은 사무실에 연락하세요.
q He did not respond ___ my question. | to/for/at | respond to. 그는 내 질문에 답하지 않았다.
q Please put the chairs ___. | in the hall/the hall/hall | put + 무엇을 + 어디에. 의자를 홀에 놓아 주세요.
@ xa6 | 누구에게 무엇을 | U5
p give, send, offer, show, buy 뒤에는 "사람 + 물건"이 와요. 순서를 바꾸면 "물건 + to 사람"이고, buy와 make는 for를 써요. explain, announce는 반드시 to 사람이에요.
e send *me the file* = send *the file to me* | 나에게 파일을 보내다
e explain the rule *to us* (explain us 아님) | 우리에게 규칙을 설명하다
q The company offered ___ a job. | her/to her/she | offer + 사람 + 물건. 회사는 그녀에게 일자리를 제안했다.
q Please send the invoice ___ Mr. Moon. | to/for/at | send + 물건 + to 사람. 문 씨에게 청구서를 보내세요.
q The guide explained the rules ___. | to us/us/we | explain + 물건 + to 사람. 안내인이 우리에게 규칙을 설명했다.
q I bought a gift ___ my coworker. | for/to/of | buy + 물건 + for 사람. 동료에게 줄 선물을 샀다.
@ xa7 | 목적어를 설명하는 말 | U6
p make, keep, find, consider, call은 "목적어 + 설명"을 데려와요. 목적어의 상태를 말하면 형용사를 써요. 우리말로 "~하게"라서 부사를 고르기 쉬우니 조심하세요.
e keep the room *clean* (cleanly 아님) | 방을 깨끗하게 유지하다
e call him *a genius* | 그를 천재라고 부르다
q Please keep the door ___. | open/openly/opens | keep + 목적어 + 형용사. 문을 열어 두세요.
q I found the book ___. | useful/usefully/use | find + 목적어 + 형용사. 그 책이 유용하다고 느꼈다.
q The news made us ___. | happy/happily/happiness | make + 목적어 + 형용사. 그 소식은 우리를 기쁘게 했다.
q They consider Ms. Jo ___ expert. | an/at/to | consider + 사람 + 명사. 그들은 조 씨를 전문가로 여긴다.
@ xa8 | 명령문, there, it | H1.4 H1.2 U14
p 부탁이나 명령은 주어 없이 동사원형으로 시작해요. "~이 있다"는 there is/are이고, 뒤에 오는 명사가 진짜 주어예요. 시간, 날씨, 거리는 it으로 말해요.
e Please *fill* out the form. | 양식을 작성하세요.
e *There are* two problems. | 문제가 두 개 있다.
e *It* takes an hour. | 한 시간이 걸린다.
q Please ___ your seat belt. | fasten/fastening/fastens | 명령문은 동사원형. 안전벨트를 매세요.
q ___ are several reasons for the delay. | There/It/They | "여러 이유가 있다" → There are. 지연에는 여러 이유가 있다.
q There ___ a bank near the hotel. | is/are/be | 진짜 주어 a bank는 단수. 호텔 근처에 은행이 있다.
q ___ is two miles to the station. | It/There/That | 거리는 it. 역까지 2마일이다.
# 2. 주어, 목적어, 보어
@ xb1 | -ing와 to로 만든 주어 | U8 H7.1 H8.1
p "~하는 것은"이라고 말하려면 동사를 -ing나 to 동사로 바꿔 주어 자리에 넣어요. 이런 주어는 하나로 세서 단수 동사를 써요.
e *Reading* reports *takes* time. | 보고서를 읽는 것은 시간이 걸린다.
q ___ a team is not easy. | Managing/Manage/Managed | "이끄는 것은" → -ing 주어. 팀을 관리하는 것은 쉽지 않다.
q Checking emails ___ an hour every day. | takes/take/taking | -ing 주어는 단수. 이메일 확인은 매일 한 시간 걸린다.
q ___ a good job requires patience. | Finding/Finds/Found | -ing 주어. 좋은 일자리를 찾는 데는 인내가 필요하다.
q Her goal is ___ a new store. | to open/opens/opened | "여는 것" → to 동사 보어. 그녀의 목표는 새 가게를 여는 것이다.
@ xb2 | 문장이 통째로 주어 | U9 U10 H18.1
p that, whether, what, who, when 등이 이끄는 "주어 + 동사" 덩어리가 명사처럼 주어, 목적어, 보어가 돼요. 덩어리 주어도 하나로 세서 단수예요.
e *What he said* is true. | 그가 말한 것은 사실이다.
e *Whether she will come* is unknown. | 그녀가 올지는 알려지지 않았다.
q ___ the store will close is not certain. | Whether/Despite/During | "닫을지 아닐지는" → Whether. 가게가 닫을지는 확실하지 않다.
q That sales increased ___ good news. | is/are/being | 덩어리 주어는 단수. 매출이 늘었다는 것은 좋은 소식이다.
q ___ we need is more time. | What/That/Which | need의 목적어가 없으니 "~하는 것" What. 우리에게 필요한 것은 시간이다.
q ___ will lead the project has not been decided. | Who/Whose/Whom | "누가 이끌지는" → Who. 누가 이끌지는 정해지지 않았다.
@ xb3 | 가짜 주어 it과 진짜 주인공 | U11 U12 U13 F3 H7.2
p 긴 주어는 뒤로 보내고 빈자리에 it을 놓아요. to 동사를 누가 하는지는 for 사람으로, kind나 careless 같은 성격 말 뒤에서는 of 사람으로 밝혀요. -ing를 누가 하는지는 소유격으로 밝혀요. 누구나 해당되면 생략해요.
e *It* is important *to check* the date. | 날짜를 확인하는 것은 중요하다.
e It is easy *for me* / It is kind *of you* | 내가 하기 쉽다 / 당신은 친절하다
e *his* being late | 그가 늦는 것
q ___ is necessary to wear a helmet. | It/That/There | 가짜 주어 it. 헬멧을 써야 한다.
q It is important ___ all staff to attend. | for/of/to | 누가 하는지 → for. 모든 직원이 참석하는 것이 중요하다.
q It was kind ___ you to help us. | of/for/to | 성격(kind) → of. 도와주시다니 친절하세요.
q We appreciate ___ joining us today. | your/you are/yourself | -ing를 하는 사람 → 소유격. 오늘 함께해 주셔서 감사합니다.
@ xb4 | to와 -ing에 따라 뜻이 바뀌는 동사 | U16
p remember, forget, regret은 뒤가 to면 "앞으로 할 일", -ing면 "이미 한 일"이에요. stop -ing는 "그만두다", stop to는 "~하려고 멈추다"예요. try to는 노력, try -ing는 시험 삼아 해 보기예요.
e Remember *to lock* the door. | 문 잠그는 것을 기억해. (앞으로)
e I remember *locking* the door. | 문을 잠근 기억이 난다. (이미)
q Please remember ___ the lights when you leave. | to turn off/turning off/turned off | 앞으로 할 일 → to. 나갈 때 불 끄는 것을 기억하세요.
q I remember ___ him last year. | meeting/to meet/meet | 이미 한 일 → -ing. 작년에 그를 만난 기억이 난다.
q The factory stopped ___ that model in 2020 because nobody bought it. | making/to make/make | "만드는 것을 그만두다" → -ing. 2020년에 그 모델 생산을 멈췄다.
q Don't forget ___ your passport tomorrow. | to bring/bringing/brought | 앞으로 할 일 → to. 내일 여권 가져오는 것을 잊지 마세요.
@ xb5 | 문장이 통째로 목적어 | U17 H18.2
p say, think, know, show, announce 뒤에는 that + 주어 + 동사가 와요. that은 자주 생략돼요. sure, aware, happy 같은 형용사 뒤에도 that절이 와요.
e The report shows *that sales fell*. | 보고서는 매출이 떨어졌음을 보여 준다.
e I think *(that)* he is right. | 그가 옳다고 생각한다.
q The survey shows ___ customers are satisfied. | that/what/despite | 뒤 문장이 완전함 → that. 설문은 고객이 만족한다는 것을 보여 준다.
q We believe the plan ___ succeed. | will/to/being | that이 생략된 절이라 동사가 필요해요. 그 계획이 성공할 것이라 믿는다.
q Please make sure ___ the door is locked. | that/of/what | make sure that + 주어 + 동사. 문이 잠겼는지 확인하세요.
q The company announced ___ it would hire 50 people. | that/what/about | 뒤 문장이 완전함 → that. 회사는 50명을 뽑겠다고 발표했다.
@ xb6 | myself, yourself | U18 H11.2
p 주어와 목적어가 같은 사람이면 -self를 써요. 강조하려고 "직접"이라는 뜻으로 넣기도 하는데, 이때는 빼도 문장이 완전해요. by oneself는 "혼자서"예요.
e She introduced *herself*. | 그녀는 자기를 소개했다.
e I fixed it *myself*. | 내가 직접 고쳤다.
q Mr. Ha hurt ___ while moving the desk. | himself/him/his | 하 씨가 자신을 다치게 함 → himself. 책상을 옮기다 다쳤다.
q The president ___ answered the phone. | himself/his/him | 빼도 완전한 문장 → 강조의 himself. 사장이 직접 전화를 받았다.
q She finished the work by ___. | herself/her/hers | by oneself = 혼자서. 그녀는 혼자 일을 끝냈다.
q Please help ___ to some coffee. | yourself/your/yours | help yourself = 마음껏 드세요. 커피를 마음껏 드세요.
@ xb7 | 전치사 뒤에 오는 것 | U19 F4
p 전치사 뒤에는 명사, 대명사 목적격, -ing가 와요. to 동사나 that절은 오지 못해요. 예외로 in that(~라는 점에서)과 except that(~만 빼면)이 있어요. whether나 what절은 올 수 있어요.
e after *finishing* the work | 일을 끝낸 뒤에
e *in that* it is cheap | 싸다는 점에서
q She left without ___ goodbye. | saying/to say/said | 전치사 뒤 → -ing. 그녀는 인사도 없이 떠났다.
q Between you and ___, the plan is risky. | me/I/my | 전치사 뒤 → 목적격. 우리끼리 얘기지만 그 계획은 위험하다.
q We talked about ___ we should move. | whether/that/if | 전치사 뒤에는 whether만 돼요. 이사할지에 관해 이야기했다.
q This car is special ___ it uses no gas. | in that/in/that of | in that = ~라는 점에서. 이 차는 기름을 안 쓴다는 점에서 특별하다.
@ xb8 | 가짜 목적어 it | U20 H2.2
p make, find, think, consider 뒤에서 긴 목적어(to 동사, that절)는 뒤로 보내고 빈자리에 it을 넣어요. "make it 형용사 to 동사" 모양을 통째로 외우세요.
e The app makes *it* easy *to pay*. | 그 앱은 결제를 쉽게 해 준다.
q The new system makes ___ possible to work from home. | it/that/this is | make it + 형용사 + to. 새 시스템은 재택근무를 가능하게 한다.
q I found it difficult ___ the manual. | to understand/understand/understood | 진짜 목적어 → to 동사. 설명서를 이해하기 어려웠다.
q Heavy traffic made it ___ to arrive on time. | impossible/impossibly/impossibility | it 뒤 → 형용사. 교통 체증으로 제시간 도착이 불가능했다.
q We consider ___ important to listen to customers. | it/its/there | consider it + 형용사 + to. 고객 말을 듣는 것이 중요하다고 여긴다.
@ xb9 | 누구에게 ~하라고 하다 | U22 F5
p ask, tell, want, allow, encourage, expect, advise, require는 "사람 + to 동사"를 데려와요. 뒤에 무엇이 오는지는 앞 동사가 정해요: ask류는 to, make류는 동사원형, see류는 원형이나 -ing.
e allow visitors *to park* | 방문객이 주차하게 허락하다
e encourage staff *to rest* | 직원이 쉬도록 권하다
q The manager asked me ___ the report. | to finish/finish/finishing | ask + 사람 + to. 관리자가 보고서를 끝내라고 했다.
q This card allows you ___ the building. | to enter/enter/entering | allow + 사람 + to. 이 카드로 건물에 들어갈 수 있다.
q We expect sales ___ next year. | to rise/rise/rising up | expect + 목적어 + to. 내년에 매출이 오를 것으로 예상한다.
q Employees are encouraged ___ the seminar. | to attend/attend/attending | 수동태가 되어도 to는 남아요. 직원들에게 세미나 참석을 권한다.
@ xb10 | make, let, have, help | U23 H7.4
p make, let, have(시키다) 뒤에는 "사람 + 동사원형"이 와요. help는 동사원형과 to 동사 둘 다 돼요. get은 뜻이 비슷해도 to 동사를 써요.
e let me *know* | 나에게 알려 줘
e help us *(to) save* time | 우리가 시간을 아끼게 돕다
q Please let me ___ if you need help. | know/to know/knowing | let + 사람 + 원형. 도움이 필요하면 알려 주세요.
q The boss had him ___ the letter. | write/to write/wrote | have + 사람 + 원형. 상사가 그에게 편지를 쓰게 했다.
q This tool will help you ___ time. | save/saving/saved | help + 사람 + 원형. 이 도구는 시간을 아끼게 도와준다.
q The rain made us ___ the event. | cancel/to cancel/canceling | make + 사람 + 원형. 비 때문에 행사를 취소했다.
@ xb11 | 보고 듣는 동사와 keep | U24
p see, hear, watch, notice 뒤에는 "목적어 + 동사원형 또는 -ing"가 와요. -ing는 하는 중인 모습을 강조해요. keep, leave, find 뒤의 -ing는 "계속 ~하게, ~하는 중인"이에요.
e I saw him *leaving*. | 그가 나가는 중인 것을 봤다.
e keep customers *waiting* | 손님을 계속 기다리게 하다
q I heard someone ___ my name. | calling/to call/called to | hear + 목적어 + -ing. 누군가 내 이름을 부르는 것을 들었다.
q Sorry to keep you ___. | waiting/to wait/wait | keep + 목적어 + -ing. 기다리게 해서 미안합니다.
q We watched the workers ___ the bridge. | build/to build/built by | watch + 목적어 + 원형. 일꾼들이 다리 짓는 것을 지켜봤다.
q He found his son ___ on the sofa. | sleeping/to sleep/sleeps | find + 목적어 + -ing. 아들이 소파에서 자는 것을 발견했다.
@ xb12 | 목적어가 당할 때 p.p. | U25 U26
p 목적어가 직접 하면 원형이나 -ing나 to, 목적어가 당하면 p.p.예요. have/get + 물건 + p.p.는 "남을 시켜서 ~되게 하다" 또는 "~을 당하다"예요.
e have my car *repaired* | 차를 (맡겨서) 수리하다
e keep me *informed* | 나에게 계속 알려 주다
q I had my hair ___ yesterday. | cut/to cut/cutting | 머리는 잘리는 것 → p.p.(cut). 어제 머리를 잘랐다.
q We need to get the printer ___. | fixed/fix/fixing | 프린터는 수리되는 것 → p.p. 프린터를 고쳐야 한다.
q Please keep us ___ of any changes. | informed/inform/informing | 우리는 알림을 받는 것 → p.p. 변경 사항을 계속 알려 주세요.
q He had his wallet ___ on the bus. | stolen/steal/stealing | 지갑은 도난당한 것 → p.p. 버스에서 지갑을 도둑맞았다.
# 3. 주어와 동사 맞추기
@ xc1 | 단수면 단수, 복수면 복수 | H4.1
p 단수 주어에는 is, has, 동사+s를, 복수 주어에는 are, have, 동사원형을 써요. 명사의 s는 복수, 동사의 s는 단수 표시라 서로 반대예요. 셀 수 없는 명사와 -ing 주어도 단수예요.
e The *shop sells* / The *shops sell* | 가게가 판다 / 가게들이 판다
q The employees ___ lunch at noon. | have/has/having | 복수 주어. 직원들은 정오에 점심을 먹는다.
q The new policy ___ on Monday. | begins/begin/beginning | 단수 주어. 새 정책은 월요일에 시작된다.
q This information ___ useful. | is/are/being | information은 셀 수 없어 단수. 이 정보는 유용하다.
q The results of the test ___ available. | are/is/being | 진짜 주어 results는 복수. 시험 결과를 볼 수 있다.
@ xc2 | 수량을 말하는 주어 | H4.2
p each, every, one of + 복수명사는 단수예요. many, several, both, a number of(많은)는 복수, the number of(~의 수)는 단수예요. most, some, all, half + of는 of 뒤 명사를 보고 맞춰요.
e *One* of the rooms *is* free. | 방 하나가 비어 있다.
e *A number of* people *were* / *The number of* people *was* | 많은 사람이 / 사람들의 수가
q One of the computers ___ broken. | is/are/were | 진짜 주어는 One. 컴퓨터 하나가 고장 났다.
q Every employee ___ a parking space. | has/have/having | every는 단수. 모든 직원에게 주차 자리가 있다.
q A number of customers ___ about the noise. | have complained/has complained/complaining | a number of = 많은 → 복수. 많은 손님이 소음을 불평했다.
q Most of the work ___ finished. | is/are/were | of 뒤 work는 셀 수 없음 → 단수. 일이 대부분 끝났다.
@ xc3 | and, or로 이어진 주어 | H4.3
p A and B와 both A and B는 복수예요. either A or B, neither A nor B, not only A but also B는 동사와 가까운 B에 맞춰요. A as well as B는 앞의 A에 맞춰요.
e Neither he nor *I am* ready. | 그도 나도 준비가 안 됐다.
e *The chef*, as well as the waiters, *is* new. | 종업원들뿐 아니라 요리사도 새로 왔다.
q The manager and the assistant ___ out today. | are/is/was | A and B → 복수. 관리자와 비서는 오늘 외근이다.
q Either the bus or the trains ___ delayed. | are/is/was | 가까운 trains에 맞춤 → 복수. 버스나 기차 중 하나가 늦는다.
q Not only the players but also the coach ___ tired. | is/are/were | 가까운 coach에 맞춤 → 단수. 선수들뿐 아니라 감독도 지쳤다.
q Ms. Do, as well as her coworkers, ___ in Tokyo. | is/are/were | 앞의 Ms. Do에 맞춤 → 단수. 도 씨는 동료들과 함께 도쿄에 있다.
@ xc4 | 관계사절 안의 동사 | H4.4
p who, which, that 바로 뒤의 동사는 그 앞의 명사(선행사)에 맞춰요. 앞 명사가 단수면 단수, 복수면 복수예요.
e a *man* who *works* here | 여기서 일하는 남자
e *people* who *work* here | 여기서 일하는 사람들
q Customers who ___ early get a gift. | arrive/arrives/arriving | Customers가 복수. 일찍 오는 손님은 선물을 받는다.
q We need a room that ___ thirty people. | holds/hold/holding | a room이 단수. 30명이 들어가는 방이 필요하다.
q The books that ___ on the shelf are old. | are/is/being | The books가 복수. 선반 위의 책들은 오래됐다.
q He is an artist who ___ with glass. | works/work/working | an artist가 단수. 그는 유리로 작업하는 예술가다.
# 4. 시제
@ xd1 | 현재, 과거, 미래 | U27 U28 H6.1
p 현재형은 습관, 사실, 정해진 시간표에 써요(usually, every day). 과거형은 끝난 일(yesterday, ago)이에요. 미래는 will, be going to, 이미 잡힌 약속은 be + -ing로도 말하고, be about to는 "막 ~하려고 하다"예요.
e The train *leaves* at six. | 기차는 6시에 떠난다. (시간표)
e I *am meeting* him tomorrow. | 내일 그를 만나기로 했다. (약속)
q Our store usually ___ at ten. | opens/opened/is opening | usually → 현재형. 우리 가게는 보통 10시에 연다.
q The company ___ its name three years ago. | changed/changes/has changed | ago → 과거형. 회사는 3년 전에 이름을 바꿨다.
q The new branch ___ next spring. | will open/opened/has opened | next spring → 미래. 새 지점은 내년 봄에 연다.
q Hurry up. The movie is about ___. | to start/starting/start | be about to + 동사. 영화가 막 시작하려고 한다.
@ xd2 | 지금 하는 중 | H6.2 H3.2
p be + -ing는 "하는 중", be + p.p.는 "되다", have + p.p.는 "해 왔다"예요. be 뒤에 동사원형은 올 수 없어요. know, own, need, belong처럼 상태를 말하는 동사는 보통 진행형으로 쓰지 않아요.
e She *is working*. / She *was working* at nine. | 일하는 중이다 / 9시에 일하는 중이었다
e I *know* him. (am knowing 아님) | 그를 안다.
q The engineers are ___ the machine now. | testing/test/tests | be + -ing. 기술자들이 지금 기계를 시험하고 있다.
q When I called, he ___ dinner. | was having/has had/is having | 과거 그 순간 하던 중 → was -ing. 전화했을 때 그는 저녁을 먹고 있었다.
q This time tomorrow, we ___ to Paris. | will be flying/flew/were flying | 미래 그 순간 하는 중 → will be -ing. 내일 이맘때 파리로 날아가고 있을 것이다.
q Mr. Song ___ two restaurants. | owns/is owning/owning | own은 상태 → 진행형 안 씀. 송 씨는 식당 두 개를 가지고 있다.
@ xd3 | 현재완료의 네 가지 뜻 | U29 F6
p have + p.p.는 과거와 지금을 잇는 말이에요. 계속(since, for), 경험(ever, twice), 막 끝냄(just, already), 결과(그래서 지금 ~)를 나타내요. 지금도 하고 있음을 강조하면 have been -ing예요. yesterday 같은 끝난 때와는 함께 못 써요.
e I *have been* to Rome twice. | 로마에 두 번 가 봤다. (경험)
e It *has been raining* for two days. | 이틀째 비가 오고 있다. (계속)
q She has just ___ the office. | left/leave/leaving | have just p.p. 그녀는 방금 사무실을 떠났다.
q We ___ for the bus for an hour, and it still hasn't come. | have been waiting/wait/waited since | 지금까지 계속 → have been -ing. 한 시간째 버스를 기다리고 있다.
q I ___ the report yesterday. | sent/have sent/have been sending | yesterday가 있으면 과거형. 어제 보고서를 보냈다.
q Have you ever ___ our factory? | visited/visit/visiting | 경험 → have p.p. 우리 공장에 와 본 적 있나요?
@ xd4 | 더 먼저, 그때까지 | U30 H6.3
p 과거보다 먼저 일어난 일은 had p.p.예요. 미래 어느 때까지 끝나 있을 일은 will have p.p.이고, by + 미래 시점이 신호예요.
e The train *had left* when I arrived. | 도착했을 때 기차는 이미 떠난 뒤였다.
e *By next May*, I *will have finished*. | 내년 5월이면 끝냈을 것이다.
q The store ___ before we got there. | had closed/closes/has closed | 도착보다 먼저 → had p.p. 도착하기 전에 가게가 닫혔다.
q By next month, she ___ here for ten years. | will have worked/worked/has worked | by + 미래 → will have p.p. 다음 달이면 10년 일한 셈이다.
q He said he ___ the email already. | had sent/sends/will have sent | 말한 것보다 먼저 → had p.p. 그는 이미 이메일을 보냈다고 했다.
q By the end of this year, we ___ five stores. | will have opened/opened/had opened | by + 미래 → will have p.p. 올해 말이면 가게 다섯 개를 연 상태일 것이다.
@ xd5 | 앞뒤 시제 맞추기 | H6.4
p 앞의 동사가 과거면 뒤 절도 과거(would, was)나 had p.p.로 맞춰요. 앞이 현재면 뒤는 뜻에 맞게 어떤 시제든 괜찮아요. 변하지 않는 사실은 과거 뒤에서도 현재형을 쓸 수 있어요.
e He *said* he *would* come. | 그는 오겠다고 말했다.
q She said she ___ call me later. | would/will/can | said가 과거 → would. 그녀는 나중에 전화하겠다고 했다.
q I thought the meeting ___ at two, but it was at three. | was/is/will be | thought가 과거 → was. 회의가 2시인 줄 알았다.
q Mr. Gu says he ___ the client yesterday. | met/meets/meet | says가 현재라 뒤는 자유, yesterday → 과거. 구 씨는 어제 고객을 만났다고 한다.
q They announced that they ___ a new model the following year. | would release/release/will be released | announced가 과거 → would. 이듬해 새 모델을 내겠다고 발표했다.
@ xd6 | to have p.p.와 having p.p. | U31
p to 동사나 -ing가 말하는 일이 문장의 동사보다 먼저 일어났으면 to have p.p., having p.p.를 써요.
e He seems *to have forgotten*. | 그는 (이미) 잊은 것 같다.
e She denied *having seen* it. | 그녀는 그것을 본 적 없다고 했다.
q She seems ___ the building an hour ago. | to have left/to leave/leaving | 보이는 지금보다 먼저 → to have p.p. 한 시간 전에 나간 것 같다.
q He is proud of ___ the prize last year. | having won/win/to win | 전치사 뒤이고 먼저 일어난 일 → having p.p. 작년에 상을 받은 것을 자랑스러워한다.
q The painting is believed ___ in 1650. | to have been painted/to paint/painting | 믿는 지금보다 먼저, 그려진 것 → to have been p.p. 1650년에 그려진 것으로 여겨진다.
q I am sorry ___ you waiting yesterday. | to have kept/keep/kept | 미안한 지금보다 먼저 → to have p.p. 어제 기다리게 해서 미안합니다.
# 5. 조동사
@ xe1 | can, may, must, should | U32 U33 H3.1
p 조동사 뒤에는 늘 동사원형이에요. can은 능력과 허가, may는 허가, should와 ought to는 충고, must와 have to는 의무예요. must not은 "하면 안 된다", don't have to는 "안 해도 된다"예요.
e You *must not* smoke here. | 여기서 담배 피우면 안 된다.
e You *don't have to* come. | 안 와도 된다.
q Visitors must ___ at the front desk. | register/registers/registering | 조동사 + 원형. 방문객은 안내대에서 등록해야 한다.
q It's free, so you ___ pay. | don't have to/must not/cannot | "안 내도 된다" → don't have to. 무료라서 돈을 안 내도 된다.
q You ___ see a doctor about that cough. | should/ought/have | 충고 → should + 원형. 그 기침은 병원에 가 보는 게 좋다.
q You may ___ your bags here. | leave/to leave/leaving | may + 원형. 가방을 여기 두어도 됩니다.
@ xe2 | 아마, 틀림없이, 그럴 리가 | U34 F7
p 확신의 크기로 고르세요. must(틀림없이), should/ought to(아마 그럴 것), may/might/could(그럴지도), can't(그럴 리 없다). should와 ought to는 충고 말고 "예상대로라면"이라는 뜻도 있어요.
e He *must* be tired. | 그는 피곤한 게 틀림없다.
e That *can't* be true. | 그게 사실일 리 없다.
q The lights are on, so someone ___ be home. | must/can't/must not | 불이 켜짐 → 틀림없이. 누군가 집에 있는 게 틀림없다.
q She just ate a big lunch. She ___ be hungry. | can't/must/should | 방금 많이 먹음 → 그럴 리 없다. 배고플 리 없다.
q Take an umbrella. It ___ rain later. | might/can't/must not | 가능성 → might. 나중에 비가 올지도 모른다.
q The package was sent on Monday, so it ___ arrive today. | should/can't/must not | 예상대로라면 → should. 월요일에 보냈으니 오늘 도착할 것이다.
@ xe3 | 지나간 일 추측과 후회 | U35
p 조동사 + have p.p.는 과거 이야기예요. must have p.p.는 "틀림없이 ~했다", may have p.p.는 "~했을지도", can't have p.p.는 "~했을 리 없다", should have p.p.는 "~했어야 했는데 (안 했다)"예요.
e I *should have called*. | 전화했어야 했는데.
e He *must have left*. | 그는 떠난 게 틀림없다.
q The road is wet. It must ___ last night. | have rained/rain/be raining | 과거의 확신 → must have p.p. 어젯밤 비가 온 게 틀림없다.
q I missed the bus. I should ___ earlier. | have left/leave/left | 후회 → should have p.p. 더 일찍 나섰어야 했다.
q He was in London then, so he ___ have been at the party in Seoul. | can't/must/should | 그럴 리 없다 → can't have p.p. 그가 서울 파티에 있었을 리 없다.
q I can't find my key. I may have ___ it at work. | left/leave/leaving | may have p.p. 열쇠를 회사에 두고 왔을지도 모른다.
@ xe4 | 요청하는 말 뒤의 동사원형 | U36 H3.4
p suggest, recommend, request, ask, demand, insist, require와 essential, important, necessary 뒤의 that절이 "~해야 한다"는 뜻이면 (should) + 동사원형을 써요. 주어가 he여도 s를 붙이지 않고, 과거여도 원형이에요.
e I suggest that he *take* a rest. | 그가 쉬는 게 좋겠다고 제안한다.
e It is essential that she *be* on time. | 그녀가 제시간에 오는 것이 꼭 필요하다.
q The doctor recommended that he ___ more water. | drink/drinks/drank | recommend that + 원형. 의사는 물을 더 마시라고 권했다.
q It is necessary that every form ___ signed. | be/is/was | necessary that + 원형. 모든 양식이 서명되어야 한다.
q We requested that the meeting ___ postponed. | be/was/is | request that + 원형. 회의 연기를 요청했다.
q The manager insisted that Ms. An ___ the project. | lead/leads/led | insist that(~해야 한다) + 원형. 관리자는 안 씨가 이끌어야 한다고 주장했다.
@ xe5 | 자주 쓰는 조동사 표현 | U37
p used to(예전엔 ~했다), had better(~하는 게 좋다), would rather A than B(B보다 A 하겠다), may as well(~하는 편이 낫다), cannot help -ing(~하지 않을 수 없다). be used to -ing는 "~에 익숙하다"라서 달라요.
e I *used to live* here. | 예전에 여기 살았다.
e I *am used to living* alone. | 혼자 사는 데 익숙하다.
q He used to ___ in a bank, but now he teaches. | work/working/worked | used to + 원형. 그는 예전에 은행에서 일했다.
q You had better ___ now, or you will be late. | leave/to leave/leaving | had better + 원형. 지금 나서는 게 좋다.
q I would rather walk ___ take a crowded bus. | than/to/as | would rather A than B. 붐비는 버스를 타느니 걷겠다.
q She is used to ___ early. | getting up/get up/got up | be used to + -ing. 그녀는 일찍 일어나는 데 익숙하다.
# 6. 수동태
@ xf1 | 뒤에 말이 남는 수동태 | U38 U39 H5.2
p give나 offer는 사람이 주어가 되어도 뒤에 물건이 남아요. 그래서 "뒤에 명사가 있으니 능동"이라고 단정하면 안 돼요. call, make, keep의 수동태 뒤에는 명사나 형용사가, ask와 allow의 수동태 뒤에는 to 동사가 남아요.
e She *was given* a prize. | 그녀는 상을 받았다.
e The door *was kept* open. | 문은 열린 채로 있었다.
q Ms. Rho ___ a new position last week. | was offered/offered/offering | 제안을 받은 것 → 수동. 노 씨는 새 자리를 제안받았다.
q Visitors are not allowed ___ photos. | to take/take/taking | be allowed to. 방문객은 사진을 찍을 수 없다.
q The food must be kept ___. | cold/coldly/coldness | be kept + 형용사. 음식은 차갑게 보관해야 한다.
q All staff ___ a bonus in December. | were given/gave/giving | 보너스를 받은 것 → 수동. 전 직원이 12월에 보너스를 받았다.
@ xf2 | 시제와 함께 쓰는 수동태 | U40
p 조동사 뒤는 be p.p., 진행은 be being p.p., 완료는 have been p.p.예요. been과 being을 헷갈리지 마세요.
e The road *is being repaired*. | 도로가 수리되는 중이다.
e The order *has been shipped*. | 주문품이 발송되었다.
q The problem will ___ soon. | be solved/solve/been solved | will + be p.p. 문제가 곧 해결될 것이다.
q The lobby is ___ painted now. | being/been/be | 지금 되는 중 → being p.p. 로비가 지금 칠해지고 있다.
q Your request has ___ approved. | been/being/be | have + been p.p. 요청이 승인되었다.
q The forms should ___ by Friday. | be returned/return/being returned | should + be p.p. 양식은 금요일까지 반납되어야 한다.
@ xf3 | 모양을 조심할 수동태 | U41 U42
p take care of 같은 덩어리 동사는 수동태가 되어도 전치사가 남아요. made to(시켜져서), seen to(~하는 것이 보여)처럼 원형이 to 동사로 바뀌기도 해요. 묻는 말은 be를 앞으로 보내고, 명령은 "Let 목적어 be p.p."예요. It is said that은 "~라고 한다"예요.
e The baby *was taken care of*. | 아기는 보살핌을 받았다.
e *Was* the letter *sent*? | 편지가 보내졌나요?
q The matter will be dealt ___ tomorrow. | with/to/at | deal with의 with가 남아요. 그 문제는 내일 처리된다.
q He was made ___ for two hours. | to wait/wait/waiting | be made to. 그는 두 시간을 기다려야 했다.
q When ___ this bridge built? | was/did/has | 다리는 지어지는 것 → was ~ built. 이 다리는 언제 지어졌나?
q It ___ that the hotel is haunted. | is said/says/said | It is said that = ~라고 한다. 그 호텔에는 귀신이 나온다고 한다.
@ xf4 | to be p.p.와 being p.p. | U43
p to 동사나 -ing를 "당하는" 쪽이면 to be p.p., being p.p.로 바꿔요. need, require 뒤에서는 -ing만 써도 "~될 필요가 있다"는 뜻이에요.
e I want *to be promoted*. | 승진되고 싶다.
e She hates *being told* what to do. | 그녀는 이래라저래라 듣는 것을 싫어한다.
q The contract needs ___ by both sides. | to be signed/to sign/signed | 계약서는 서명되는 것 → to be p.p. 양쪽이 서명해야 한다.
q He left the party without ___ by anyone. | being seen/seeing/to be seen | 전치사 뒤, 보이는 것 → being p.p. 아무에게도 안 보이고 떠났다.
q Mr. Tak hopes ___ to the Paris office. | to be transferred/transferring/to transferring | 전근 보내지는 것 → to be p.p. 탁 씨는 파리로 전근 가길 바란다.
q These windows need ___. | cleaning/clean/to clean | need -ing = ~될 필요가 있다. 이 창문들은 닦아야 한다.
@ xf5 | 감정은 사람이 받는 것 | H5.3
p excite, satisfy, disappoint, interest, surprise는 "감정을 느끼게 하다"라는 뜻이에요. 사람이 느끼면 be + p.p., 물건이나 일이 느끼게 하면 능동이나 -ing예요.
e I *was surprised*. | 나는 놀랐다. (느낌을 받음)
e The news *surprised* me. | 그 소식이 나를 놀라게 했다.
q The customers were ___ with the service. | satisfied/satisfying/satisfy | 사람이 느낌 → p.p. 손님들은 서비스에 만족했다.
q The results ___ everyone. | disappointed/were disappointed/disappointing | 결과가 느끼게 함 → 능동. 결과가 모두를 실망시켰다.
q We are ___ to announce a new product. | pleased/pleasing/please | 사람이 느낌 → p.p. 신제품을 발표하게 되어 기쁩니다.
q The new game ___ many children. | excites/is excited/exciting | 게임이 느끼게 함 → 능동. 새 게임은 많은 아이를 신나게 한다.
@ xf6 | by를 안 쓰는 수동태 | F8 H5.4
p 통째로 외우세요. be interested in, be satisfied with, be covered with, be based on, be involved in, be known for(~로 유명), be known as(~로서 알려짐), be dedicated to -ing.
e be *known for* its food | 음식으로 유명하다
e be *dedicated to* helping | 돕는 데 헌신하다
q She is interested ___ marketing. | in/with/by | be interested in. 그녀는 마케팅에 관심이 있다.
q The movie is based ___ a true story. | on/in/for | be based on. 그 영화는 실화를 바탕으로 한다.
q The city is known ___ its beaches. | for/as/to | 유명한 이유 → for. 그 도시는 해변으로 유명하다.
q We are dedicated to ___ the best service. | providing/provide/provided | dedicated to + -ing. 최고의 서비스를 제공하는 데 힘씁니다.
# 7. 가정법
@ xk1 | 지금 사실과 반대로 | U44
p 지금 사실이 아닌 일을 상상할 때 If + 과거형, 주어 + would/could + 동사원형이에요. be동사는 were를 써요. 과거형이지만 뜻은 "지금"이에요.
e If I *had* time, I *would help* you. | 시간이 있으면 도와줄 텐데. (지금 시간이 없음)
q If I ___ you, I would accept the offer. | were/am/had been | 지금 반대 → were. 내가 너라면 받아들일 텐데.
q If we had more money, we ___ a bigger office. | would rent/will rent/rented | 가정법 과거 → would + 원형. 돈이 더 있으면 큰 사무실을 빌릴 텐데.
q If she ___ Spanish, she could work in Madrid. | spoke/speaks/had spoken | 지금 반대 → 과거형. 스페인어를 하면 마드리드에서 일할 수 있을 텐데.
q What would you do if you ___ your job? | lost/lose/will lose | 상상 → 과거형. 직장을 잃는다면 어떻게 할 거야?
@ xk2 | 혹시라도 | U45 H6.5
p If + 주어 + should + 동사원형은 "혹시라도 ~하면"이고, 뒤에는 명령문이나 will이 자주 와요. If + were to는 일어날 것 같지 않은 상상이에요. 토익 안내문에는 should가 자주 나와요.
e If you *should need* help, call us. | 혹시 도움이 필요하면 전화하세요.
e If it *were to* snow in July, | 만약 7월에 눈이 온다면
q If you ___ have any questions, please email us. | should/would/were | 혹시라도 → should. 혹시 질문이 있으면 이메일 주세요.
q If the machine should stop, ___ this button. | press/pressed/would press | should 뒤 명령문. 혹시 기계가 멈추면 이 버튼을 누르세요.
q If the sun ___ to disappear, we could not live. | were/is/has | were to = 거의 없을 일. 태양이 사라진다면 살 수 없을 것이다.
q If the item should ___ damaged, we will replace it. | arrive/arrives/arrived | should + 원형. 혹시 파손되어 도착하면 바꿔 드립니다.
@ xk3 | 지난 사실과 반대로 | U46
p 이미 지난 일을 반대로 상상하면 If + had p.p., 주어 + would/could have p.p.예요. "그때 그랬다면 지금은"처럼 섞이면 If + had p.p., would + 동사원형이에요.
e If I *had known*, I *would have come*. | 알았더라면 갔을 텐데.
e If I *had slept* well, I *would be* fine *now*. | 잘 잤더라면 지금 괜찮을 텐데.
q If we ___ earlier, we would have caught the train. | had left/left/leave | 뒤에 would have p.p. → had p.p. 더 일찍 떠났더라면 기차를 탔을 텐데.
q If he had studied, he ___ the test. | would have passed/will pass/passes | 앞에 had p.p. → would have p.p. 공부했더라면 합격했을 텐데.
q If she had taken the job then, she ___ in Paris now. | would be/would have been/will be | now가 있는 섞인 가정 → would + 원형. 그때 그 일을 받았다면 지금 파리에 있을 텐데.
q If it ___ rained, the event would have been held outside. | had not/did not/has not | had not p.p. 비가 안 왔더라면 밖에서 열렸을 텐데.
@ xk4 | if가 사라진 문장 | U47 H6.6
p if를 빼면 had, were, should가 문장 맨 앞으로 나와요. Had I known = If I had known. 문장 앞에 Should나 Had가 있고 물음표가 없으면 if가 숨은 것이에요.
e *Should you need* help, call us. | 혹시 도움이 필요하면 전화하세요.
e *Had we known* earlier, | 더 일찍 알았더라면
q ___ you have any problems, please contact us. | Should/Would/Had | If you should에서 if 생략. 문제가 있으면 연락 주세요.
q ___ I known about the sale, I would have waited. | Had/If/Have | If I had known에서 if 생략. 세일을 알았더라면 기다렸을 텐데.
q ___ I in your position, I would say no. | Were/Am/If | If I were에서 if 생략. 내가 네 처지라면 거절하겠다.
q Had they arrived on time, they ___ the show. | would have seen/will see/saw | had p.p.의 짝 → would have p.p. 제시간에 왔다면 공연을 봤을 텐데.
@ xk5 | 바람과 "마치 ~처럼" | U48 U49
p I wish + 과거형은 지금 이루지 못한 바람, I wish + had p.p.는 지난 일의 후회예요. as if도 같아요: 과거형이면 "마치 (지금) ~인 것처럼", had p.p.면 "마치 ~했던 것처럼"이에요.
e I wish I *had* a car. | 차가 있으면 좋을 텐데.
e He talks as if he *knew* everything. | 마치 다 아는 것처럼 말한다.
q I wish I ___ taller. | were/am/will be | 지금의 바람 → 과거형(were). 키가 더 크면 좋을 텐데.
q I wish I ___ harder last year. | had studied/study/have studied | 지난 후회 → had p.p. 작년에 더 공부했더라면.
q She acts as if she ___ the boss, but she isn't. | were/will be/has been | 지금 사실과 반대 → were. 마치 상사인 것처럼 행동한다.
q He talked about the accident as if he ___ it himself, but he was abroad then. | had seen/sees/will see | 더 앞선 일의 반대 → had p.p. 직접 본 것처럼 말했다.
@ xk6 | 없었다면, 할 때가 됐다 | U50
p without과 but for는 "~이 없다면, 없었다면"이고 뒤에 would가 와요. It is time + 과거형은 "~할 때가 됐다", otherwise는 "안 그랬으면"이에요.
e *Without* your help, I *would have failed*. | 네 도움이 없었다면 실패했을 거야.
e It is time we *left*. | 떠날 때가 됐다.
q ___ the map, we would have gotten lost. | Without/Unless/Although | 뒤에 명사만 → Without. 지도가 없었다면 길을 잃었을 것이다.
q It is time we ___ a decision. | made/make/will make | It is time + 과거형. 결정할 때가 됐다.
q But ___ his advice, I would have quit. | for/of/to | but for = ~이 없었다면. 그의 조언이 없었다면 그만뒀을 것이다.
q I was busy; ___ I would have joined you. | otherwise/therefore/because | "안 그랬으면" → otherwise. 바빴다. 안 그랬으면 함께했을 텐데.
# 8. to부정사, 동명사, 분사
@ xh1 | 명사를 꾸미는 to | U51 H7.3
p 명사 + to 동사는 "~할 명사"예요. plan, effort, opportunity, ability, decision, right, way 뒤에 자주 와요. 살 집은 a house to live in처럼 전치사까지 남겨요.
e an opportunity *to learn* | 배울 기회
e a chair *to sit on* | 앉을 의자
q We have a plan ___ our service. | to improve/improve/improved | a plan to. 서비스를 개선할 계획이 있다.
q She has the ability ___ problems quickly. | to solve/solve/solves | the ability to. 문제를 빨리 푸는 능력이 있다.
q He needs a pen to write ___. | with/to/at | 펜을 "가지고" 쓴다 → with. 쓸 펜이 필요하다.
q In an effort ___ costs, the company moved. | to cut/cut/cuts | in an effort to. 비용을 줄이려고 회사가 옮겼다.
@ xh2 | ~하려고, ~해서, 결국 ~ | U54 U55
p to 동사는 목적(~하려고, in order to), 감정의 이유(~해서 기쁘다), 판단의 근거(~하다니), 결과(결국 ~했다)를 나타내요. easy, hard, ready, likely 뒤에서는 "~하기에 쉬운, ~할 것 같은"처럼 형용사를 꾸며요.
e I'm glad *to see* you. | 만나서 기쁘다.
e This book is easy *to read*. | 이 책은 읽기 쉽다.
e He tried again, *only to fail*. | 다시 해 봤지만 결국 실패했다.
q ___ your order, press 1. | To cancel/Cancel/Canceled | 목적 → To. 주문을 취소하려면 1번을 누르세요.
q I was surprised ___ the news. | to hear/hear/heard | 감정의 이유 → to. 소식을 듣고 놀랐다.
q Prices are likely ___ this summer. | to rise/rise/rising | be likely to. 올여름 가격이 오를 것 같다.
q She must be a genius ___ this problem. | to solve/solve/solved | 판단의 근거 → to. 이 문제를 풀다니 천재가 틀림없다.
@ xh3 | too ~ to, enough to | U56
p too + 형용사 + to는 "너무 ~해서 못 한다", 형용사 + enough + to는 "~할 만큼 충분히 ~하다"예요. enough는 형용사 뒤, 명사 앞에 와요. so ~ as to도 "~할 만큼"이에요.
e *too* heavy *to carry* | 너무 무거워서 못 나른다
e old *enough to* drive | 운전할 만큼 나이 든
q The coffee is ___ hot to drink. | too/enough/so | too ~ to. 커피가 너무 뜨거워서 못 마신다.
q The room is ___ for fifty people. | large enough/enough large/too enough | 형용사 + enough. 방은 50명에게 충분히 크다.
q We don't have ___ to finish the work. | enough time/time too/too time | enough + 명사. 일을 끝낼 시간이 부족하다.
q He was kind enough ___ us a ride. | to give/give/giving | enough to. 그는 친절하게도 차를 태워 주었다.
@ xh4 | 명사를 꾸미는 -ing와 p.p. | U52 H9.1 H9.3
p 꾸밈 받는 명사가 직접 하면 -ing, 당하면 p.p.예요. 한 단어면 명사 앞, 길면 명사 뒤에 와요. -ing나 p.p.만으로는 문장의 동사가 될 수 없어요.
e a *growing* company | 성장하는 회사 (직접)
e the *attached* file | 첨부된 파일 (당함)
e people *waiting* in line | 줄 서서 기다리는 사람들
q Please read the ___ document. | attached/attaching/attach | 문서는 첨부된 것 → p.p. 첨부된 문서를 읽으세요.
q The man ___ the box is my uncle. | carrying/carried/carries | 남자가 나름 → -ing. 상자를 나르는 남자는 삼촌이다.
q Goods ___ in Korea are popular. | made/making/make | 상품은 만들어진 것 → p.p. 한국에서 만든 상품은 인기 있다.
q There is a ___ demand for electric cars. | growing/grown/grow | 수요가 커지는 중 → -ing. 전기차 수요가 늘고 있다.
@ xh5 | boring과 bored | U53 H9.4
p 느끼게 하는 물건이나 일은 -ing, 느끼는 사람은 p.p.예요. 통째로 굳은 말도 있어요: experienced worker(경력 직원), limited time(한정된 시간), leading company(선도 기업), remaining work(남은 일), missing luggage(분실 짐).
e a *boring* movie / a *bored* child | 지루한 영화 / 지루해하는 아이
q The results were ___. | surprising/surprised/surprise | 결과가 놀라게 함 → -ing. 결과는 놀라웠다.
q ___ customers will receive a refund. | Dissatisfied/Dissatisfying/Dissatisfy | 손님이 느낌 → p.p. 불만족한 손님은 환불받는다.
q This offer is for a ___ time only. | limited/limiting/limit | limited time = 한정된 기간. 이 행사는 한정 기간만 한다.
q It was an ___ game, and everyone cheered. | exciting/excited/excite | 경기가 신나게 함 → -ing. 신나는 경기였다.
@ xh6 | 문장을 줄인 분사구문 | U57 H9.2
p 접속사와 같은 주어를 빼고 동사를 -ing로 바꾸면 분사구문이에요. 주어가 직접 하면 -ing, 당하면 p.p.로 시작해요. 뜻은 때(~하면서, ~할 때), 이유, 조건, 결과로 문맥에 맞게 읽어요.
e *Walking* home, I met Jane. | 집에 걸어가다가 제인을 만났다.
e *Located* near the station, the hotel is busy. | 역 근처에 있어서 호텔이 붐빈다.
q ___ tired, she went to bed early. | Feeling/Felt/Feels | 그녀가 느낌 → -ing. 피곤해서 일찍 잤다.
q ___ in 1950, the building is very old. | Built/Building/Builds | 건물은 지어진 것 → p.p. 1950년에 지어져 아주 오래됐다.
q The storm hit the town, ___ many houses. | damaging/damaged/damages | 결과 "그래서 ~했다" → -ing. 폭풍이 마을을 덮쳐 많은 집을 망가뜨렸다.
q ___ from the top, the city looks beautiful. | Seen/Seeing/See | 도시는 보이는 것 → p.p. 꼭대기에서 보면 도시가 아름답다.
@ xh7 | 분사구문의 여러 모양 | U58
p 앞에 not을 붙이면 "~하지 않아서", 더 먼저 일어난 일이면 having p.p.예요. when, while, after, if 같은 접속사를 남겨 두기도 해요. being은 자주 생략돼요.
e *Not knowing* the way, he asked. | 길을 몰라서 물었다.
e *Having finished* lunch, we left. | 점심을 다 먹고 떠났다.
e *When using* this machine, | 이 기계를 쓸 때
q ___ what to do, I called my boss. | Not knowing/Knowing not/Not know | not + -ing. 어떻게 할지 몰라 상사에게 전화했다.
q ___ the report, he sent it to the client. | Having finished/Finish/Finished by | 먼저 끝냄 → having p.p. 보고서를 끝내고 고객에게 보냈다.
q When ___ a card online, enter this code. | using/used/use | 접속사 + -ing. 온라인에서 카드를 쓸 때 이 번호를 넣으세요.
q ___ indicated, all prices include tax. | Unless otherwise/Without/Despite | unless otherwise indicated = 달리 표시가 없으면. 가격에는 세금이 포함된다.
@ xh8 | 주어가 다른 분사구문, with | U59
p 분사구문의 주어가 문장의 주어와 다르면 앞에 따로 밝혀요. with + 명사 + -ing/p.p.는 "~한 채로"예요. generally speaking, considering 같은 굳은 표현은 주어를 따지지 않아요.
e *It being* Sunday, the shop was closed. | 일요일이라 가게가 닫혔다.
e with his arms *folded* | 팔짱을 낀 채
q The weather ___ nice, we ate outside. | being/was/is | 접속사가 없으니 분사 → being. 날씨가 좋아서 밖에서 먹었다.
q She listened with her eyes ___. | closed/closing/close | 눈은 감긴 것 → p.p. 눈을 감은 채 들었다.
q With the deadline ___, everyone is busy. | approaching/approached/approaches | 마감이 다가옴 → -ing. 마감이 다가와서 모두 바쁘다.
q Generally ___, women live longer than men. | speaking/spoken/speak | generally speaking = 일반적으로 말하면. 여자가 남자보다 오래 산다.
@ xh9 | -ing와 명사 고르기 | H8.3
p 둘 다 명사 자리에 와요. 뒤에 목적어가 바로 붙으면 -ing, 앞에 a, the나 형용사가 있고 뒤에 of가 오면 명사예요. -ing는 부사가, 명사는 형용사가 꾸며요.
e after *reviewing* the plan | 계획을 검토한 뒤 (목적어 있음)
e after *a review of* the plan | 계획의 검토 뒤
q By ___ the price, we sold more. | reducing/reduction/reduced | 뒤에 목적어 the price → -ing. 가격을 낮춰 더 팔았다.
q The ___ of the price helped sales. | reduction/reducing/reduce | The와 of 사이 → 명사. 가격 인하가 판매를 도왔다.
q He is in charge of ___ new staff. | training/trainer/train | 뒤에 목적어 → -ing. 그는 신입 교육 담당이다.
q After careful ___, we chose plan B. | consideration/considering/consider | 형용사 뒤, 목적어 없음 → 명사. 신중히 생각한 끝에 B안을 골랐다.
@ xh10 | -ing를 쓰는 굳은 표현 | H8.4
p be busy -ing, spend 시간 -ing, have difficulty -ing, be worth -ing, feel like -ing, keep -ing. to가 전치사인 표현도 -ing예요: look forward to, be committed to, object to, be accustomed to, contribute to.
e spend an hour *cooking* | 요리하며 한 시간을 보내다
e look forward to *hearing* | 듣기를 고대하다
q She is busy ___ for the exam. | preparing/to prepare/prepare | be busy -ing. 시험 준비로 바쁘다.
q We had difficulty ___ the office. | finding/to find/found | have difficulty -ing. 사무실을 찾기 어려웠다.
q This museum is worth ___. | visiting/to visit/visited | be worth -ing. 이 박물관은 가 볼 만하다.
q The company is committed to ___ energy. | saving/save/saved | be committed to -ing. 회사는 에너지 절약에 힘쓴다.
`;
