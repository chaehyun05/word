// 문법 장 (뒷부분)과 파트 5 어휘 장. 형식은 grammar1.js와 같습니다. V는 어휘 Chapter 번호입니다.
const GRAMMAR2 = `
# 9. 명사와 대명사
@ xi1 | 셀 수 있는 명사, 없는 명사 | H10.2
p 셀 수 있는 명사는 혼자 못 써요. 앞에 a나 the를 붙이거나 뒤에 s를 붙여야 해요. information, equipment, advice, furniture, luggage, access, merchandise는 셀 수 없어서 a도 s도 안 붙어요.
e *a discount* / *discounts* (discount 혼자 X) | 할인
e *information* (informations X) | 정보
q We bought new ___ for the office. | furniture/furnitures/a furniture | 셀 수 없는 명사. 사무실에 새 가구를 샀다.
q We offer ___ to our members. | discounts/discount/a discounts | 셀 수 있는 명사는 혼자 못 써요. 회원에게 할인을 제공한다.
q She gave me some good ___. | advice/advices/an advice | 셀 수 없는 명사. 좋은 조언을 해 주었다.
q He made ___ in the report. | a mistake/mistake/a mistakes | 셀 수 있으니 a가 필요해요. 보고서에서 실수를 했다.
@ xi2 | a, the, 수량 말과 명사 | H10.3
p a, each, every, another 뒤에는 단수. many, several, few, a few, both 뒤에는 복수. much, little, a little 뒤에는 셀 수 없는 명사. all, most, some, other 뒤에는 복수나 셀 수 없는 명사가 와요.
e *every* room / *several* rooms / *much* time | 모든 방 / 여러 방 / 많은 시간
q Each ___ must wear a badge. | visitor/visitors/visit | each + 단수. 각 방문객은 명찰을 달아야 한다.
q We have received many ___. | orders/order/ordering | many + 복수. 주문을 많이 받았다.
q There isn't ___ time left. | much/many/several | time은 셀 수 없음 → much. 남은 시간이 많지 않다.
q ___ employees work from home. | Several/Every/Much | 뒤가 복수 → Several. 여러 직원이 집에서 일한다.
@ xi3 | 사람 명사와 물건 명사 | H10.4
p 같은 뿌리에서 나온 명사도 사람과 일이 달라요. applicant(지원자)/application(지원), competitor(경쟁자)/competition(경쟁), consumer(소비자)/consumption(소비). 사람은 셀 수 있으니 a나 s 없이 혼자 있으면 답이 아니에요.
e an *architect* / *architecture* | 건축가 / 건축
q ___ should bring two photos. | Applicants/Application/Applicant | 가져오는 것은 사람, 셀 수 있으니 s. 지원자는 사진 두 장을 가져와야 한다.
q Mr. Nam is an ___ at a law firm. | accountant/accounting/account | 남 씨 = 사람. 남 씨는 법률 회사의 회계사다.
q There is strong ___ between the two stores. | competition/competitor/competitors | "경쟁이 심하다". 두 가게 사이에 경쟁이 심하다.
q The ___ of the event thanked the volunteers. | organizer/organization/organizing | 감사를 전하는 것은 사람. 행사 주최자가 봉사자들에게 감사했다.
@ xi4 | 명사 + 명사 | H10.5
p 명사 두 개가 붙어 한 단어처럼 쓰여요. 앞 명사는 보통 단수이고, 복수는 뒤 명사에 s를 붙여요. job opening(빈자리), customer satisfaction, safety regulations, expiration date, application form. sales와 savings는 앞에서도 s가 있어요.
e *job openings* (jobs opening X) | 일자리 공고
e a *sales* report | 매출 보고서
q Please follow all safety ___. | regulations/regulate/regulated | 명사 + 명사, 복수는 뒤에 s. 안전 규정을 모두 지키세요.
q Customer ___ is our first goal. | satisfaction/satisfied/satisfy | customer satisfaction = 고객 만족. 고객 만족이 첫 번째 목표다.
q Fill out the ___ form and send it to us. | application/applying/applied | application form = 신청서. 신청서를 써서 보내세요.
q Check the ___ date on the milk. | expiration/expired by/expire | expiration date = 유통 기한. 우유의 유통 기한을 확인하세요.
@ xi5 | 헷갈리는 명사 | H10.6
p 모양이 비슷하거나 형용사처럼 생긴 명사예요. -al로 끝나는 proposal, approval, arrival, renewal, 그리고 initiative(계획), objective(목표), alternative(대안), complaint(불만), receipt(영수증)/reception(접수)을 외우세요.
e get *approval* | 승인을 받다
e our main *objective* | 우리의 주된 목표
q We need the director's ___ before we start. | approval/approve/approved | 소유격 뒤 → 명사 approval. 시작하기 전에 이사의 승인이 필요하다.
q Upon ___, please check in at the desk. | arrival/arrive/arrived | upon arrival = 도착하면. 도착하면 접수대에서 등록하세요.
q We have no ___ but to cancel. | alternative/alternate/alternatively | have no alternative but to = ~할 수밖에 없다. 취소할 수밖에 없다.
q The team wrote a ___ for a new park. | proposal/proposing/propose | a 뒤 → 명사 proposal. 팀은 새 공원 제안서를 썼다.
@ xi6 | he, his, him | H11.1
p 주어 자리는 he, she, they, 명사 앞은 his, her, their, 동사나 전치사 뒤는 him, her, them이에요. mine, yours, hers는 "~의 것"이라 뒤에 명사가 안 와요. on one's own은 "혼자서"예요.
e *their* office / with *them* / *theirs* | 그들의 사무실 / 그들과 / 그들의 것
q ___ will arrive at noon. | They/Them/Their | 주어 자리 → They. 그들은 정오에 도착한다.
q Ms. Seo lost ___ phone. | her/hers/she | 명사 phone 앞 → her. 서 씨는 휴대폰을 잃어버렸다.
q My desk is clean, but ___ is messy. | his/him/himself | "그의 것" → his. 내 책상은 깨끗한데 그의 것은 지저분하다.
q He started the business on ___ own. | his/him/himself | on one's own = 혼자서. 그는 혼자 사업을 시작했다.
@ xi7 | that of, those who | H11.3
p 비교할 때 앞에 나온 명사를 반복하지 않고 단수는 that, 복수는 those로 받아요. those who는 "~하는 사람들"이에요. this/that + 단수, these/those + 복수.
e Our price is lower than *that* of other shops. | 우리 가격은 다른 가게의 것(가격)보다 낮다.
e *those who* smoke | 담배 피우는 사람들
q The weather here is warmer than ___ of Seoul. | that/those/this one | 단수 weather를 받음 → that. 여기 날씨는 서울보다 따뜻하다.
q ___ who want a seat should come early. | Those/That/They | those who = ~하는 사람들. 자리를 원하는 사람은 일찍 와야 한다.
q Our products are cheaper than ___ of our competitors. | those/that/them | 복수 products를 받음 → those. 우리 제품은 경쟁사 것보다 싸다.
q ___ rules apply to everyone. | These/This/That | 복수 rules → These. 이 규칙은 모두에게 적용된다.
@ xi8 | one, another, the other | U63 H11.4
p 둘이면 one ~ the other. 셋 이상이면 one, another(또 하나), the others(나머지 전부). others는 "다른 사람들, 다른 것들"이에요. another 뒤에는 단수, other 뒤에는 복수. each other와 one another는 "서로"예요.
e I have two dogs. *One* is black, and *the other* is white. | 하나는 검고 다른 하나는 희다.
e *another* cup / *other* cups | 한 잔 더 / 다른 컵들
q This shirt is too big. Please show me ___ one. | another/other/others | another + 단수. 다른 것 하나 보여 주세요.
q Of the two plans, one is cheap, and ___ is expensive. | the other/another/others | 둘 중 나머지 하나 → the other. 하나는 싸고 다른 하나는 비싸다.
q Some people like tea, and ___ like coffee. | others/another/the other | 다른 사람들 → others. 어떤 사람은 차를, 다른 사람은 커피를 좋아한다.
q The two teams help ___. | each other/other/another | 서로 → each other. 두 팀은 서로 돕는다.
@ xi9 | some, any, most, almost | H11.5
p some은 긍정문, any는 부정문과 의문문과 if에 써요. no 뒤에는 명사가 오고 none은 혼자 써요. most는 "대부분(의)", almost는 "거의"라는 부사예요. 그래서 almost all the staff는 되고 almost staff는 안 돼요.
e *most* people / *most of the* people / *almost all* people | 대부분의 사람 / 그 사람들 대부분 / 거의 모든 사람
q We don't have ___ rooms tonight. | any/some/no | 부정문 → any. 오늘 밤은 방이 없습니다.
q ___ of the guests have arrived. | Most/Almost/Every | most of the. 손님 대부분이 도착했다.
q ___ all the seats are sold. | Almost/Most/Mostly of | "거의 모든" → almost all. 좌석이 거의 다 팔렸다.
q I looked for a pen, but there was ___. | none/no/any | 혼자 쓰는 none. 펜을 찾았지만 하나도 없었다.
@ xi10 | 명사와 대명사 짝 맞추기 | H11.6
p 대명사는 가리키는 명사의 수와 맞아야 해요. 단수면 it, its, 복수면 they, their, them이에요. 회사, 가게, 팀은 단수로 세서 it, its로 받아요.
e The *company* changed *its* logo. | 회사가 로고를 바꿨다.
q The bank moved ___ office last year. | its/their/it | 은행은 단수 → its. 은행은 작년에 사무실을 옮겼다.
q Customers can pay when ___ arrive. | they/it/their | Customers 복수, 주어 자리 → they. 손님은 도착해서 돈을 내도 된다.
q If the boxes are heavy, please don't lift ___ alone. | them/it/they | boxes 복수, 목적어 → them. 상자가 무거우면 혼자 들지 마세요.
q The printer is old, but ___ still works. | it/they/its | printer 단수, 주어 → it. 프린터는 오래됐지만 아직 된다.
# 10. 형용사와 부사
@ xj1 | 많고 적음을 말하기 | H12.2
p few, a few, many, several, a number of는 셀 수 있는 복수 앞, little, a little, much, an amount of는 셀 수 없는 명사 앞에 와요. a가 있으면 "조금 있는", 없으면 "거의 없는"이에요. a lot of와 plenty of는 둘 다 돼요.
e *a few* friends / *few* friends | 친구 몇 명 / 거의 없는 친구
q He has ___ friends here, so he is lonely. | few/a few/little | 거의 없음 + 셀 수 있음 → few. 친구가 거의 없어 외롭다.
q Please add a ___ salt. | little/few/many | 셀 수 없음 → a little. 소금을 조금 넣으세요.
q A large ___ of people came. | number/amount/much | 사람은 셀 수 있음 → number. 많은 사람이 왔다.
q We still have a ___ minutes. | few/little/much | minutes는 복수 → a few. 아직 몇 분 남았다.
@ xj2 | 닮은 형용사 | H12.3
p considerable 상당한 / considerate 배려하는, successful 성공한 / successive 연속의, responsible 책임 있는 / responsive 반응하는, reliable 믿을 만한 / reliant 의존하는, confident 자신 있는 / confidential 기밀의.
e *confidential* files | 기밀 파일
e three *successive* years | 3년 연속
q This document is ___, so do not share it. | confidential/confident/confide | 기밀의 → confidential. 이 문서는 기밀이니 공유하지 마세요.
q The change will take a ___ amount of time. | considerable/considerate/considering | 상당한 → considerable. 변경에는 상당한 시간이 걸린다.
q Our staff is ___ to customer needs. | responsive/responsible/response | be responsive to = ~에 잘 반응하다. 직원들은 고객 요구에 빨리 대응한다.
q The team won for three ___ years. | successive/successful/success | 연속의 → successive. 팀은 3년 연속 우승했다.
@ xj3 | be + 형용사 + 짝 | H12.4
p 통째로 외우세요. be available for/to, be eligible for, be responsible for, be aware of, be capable of -ing, be able to, be likely to, be subject to(~될 수 있다), be willing to.
e be *capable of* solving | 풀 능력이 있다
e be *subject to* change | 바뀔 수 있다
q Full-time workers are ___ for health insurance. | eligible/able/capable | be eligible for = ~의 자격이 있다. 정규직은 건강 보험 자격이 있다.
q The schedule is subject ___ change. | to/for/of | be subject to. 일정은 바뀔 수 있다.
q This machine is capable ___ printing 100 pages a minute. | of/to/for | be capable of -ing. 이 기계는 1분에 100쪽을 인쇄할 수 있다.
q Please be aware ___ the new parking rules. | of/to/for | be aware of. 새 주차 규칙을 알아 두세요.
@ xj4 | hard와 hardly | H13.2
p -ly가 붙어 뜻이 달라지는 부사예요. hard 열심히 / hardly 거의 ~않다, late 늦게 / lately 최근에, high 높이 / highly 매우, near 가까이 / nearly 거의, close 가까이 / closely 자세히, short 짧게 / shortly 곧.
e work *hard* / *hardly* work | 열심히 일하다 / 거의 일하지 않다
q She works ___ every day. | hard/hardly/harden | 열심히 → hard. 그녀는 매일 열심히 일한다.
q The train arrived ___ because of snow. | late/lately/latest | 늦게 → late. 눈 때문에 기차가 늦게 왔다.
q He is a ___ respected doctor. | highly/high/height | 매우 → highly. 그는 매우 존경받는 의사다.
q The store has been open for ___ ten years. | nearly/near/nearby | 거의 → nearly. 가게는 거의 10년째 열려 있다.
@ xj5 | already, still, yet, ago, once | H13.3
p already 이미, still 아직도(계속), yet은 부정문에서 "아직"이에요. still은 not 앞, yet은 not 뒤에 와요. ago는 과거형과, ever는 의문문이나 최상급과 함께, once는 "한 번, 한때"예요. have yet to는 "아직 ~하지 않았다"예요.
e I *still haven't* seen it. / I haven't seen it *yet*. | 아직 못 봤다.
q The package has not arrived ___. | yet/already/still | not ~ yet. 소포가 아직 안 왔다.
q She started here two years ___. | ago/before now/since | 기간 + ago. 그녀는 2년 전에 일을 시작했다.
q He ___ hasn't replied to my email. | still/yet/ever | still + not. 그는 아직도 답장이 없다.
q This building was ___ a hospital, but now it is a hotel. | once/ever/yet | 한때 → once. 이 건물은 한때 병원이었다.
@ xj6 | 얼마나 자주 | H13.4
p always 100%, usually, often, sometimes, seldom/rarely/hardly 거의 안 함, never 0%. 일반동사 앞, be동사나 조동사 뒤에 와요. hardly, rarely, seldom에는 이미 "안"이 들어 있어 not과 함께 쓰지 않아요.
e She *is always* on time. | 그녀는 늘 제시간에 온다.
e I *hardly ever* cook. | 나는 거의 요리하지 않는다.
q He ___ late for work. | is never/never is being/not never | be + never. 그는 절대 지각하지 않는다.
q We ___ eat out because it is expensive. | rarely/always/usually | 비싸서 "거의 안" → rarely. 비싸서 거의 외식하지 않는다.
q I can ___ hear you. Please speak louder. | hardly/hard/always | 거의 안 들림 → hardly. 거의 안 들려요. 크게 말해 주세요.
q The store ___ closes at nine, but today it closed at six. | usually/never/hardly | 보통 → usually. 보통 9시에 닫지만 오늘은 6시에 닫았다.
@ xj7 | however, therefore, besides | H13.5
p 두 문장의 뜻을 잇는 부사예요. however 하지만, therefore 그러므로, besides/moreover 게다가, otherwise 안 그러면, instead 대신에, then 그러고 나서. 부사라서 두 문장을 혼자 붙일 수 없고, 마침표나 세미콜론(;) 뒤에 와요.
e It was late; *therefore*, we left. | 늦어서 우리는 떠났다.
q The room is small. ___, it is very clean. | However/Therefore/Otherwise | 반대 → However. 방은 작지만 아주 깨끗하다.
q The road is closed. ___, you must take another way. | Therefore/However/Besides that not | 결과 → Therefore. 길이 막혔으니 다른 길로 가야 한다.
q Please leave now. ___, you will miss your flight. | Otherwise/Therefore/Instead | 안 그러면 → Otherwise. 지금 나가세요. 안 그러면 비행기를 놓쳐요.
q ___ it was raining, the game continued. | Although/However/Therefore | 두 문장을 붙이는 접속사가 필요 → Although. 비가 왔지만 경기는 계속됐다.
@ xj8 | just, only, even, well, right | H13.6
p 다른 말을 강조해요. right after(바로 뒤), just before(직전), well below(훨씬 아래), only(~만), even(~조차), quite(꽤), nearly/almost(거의). even, much, far, still, a lot은 비교급 앞에서 "훨씬"이에요.
e *right* after lunch | 점심 먹고 바로
e *even* cheaper | 훨씬 더 싼
q The bank is ___ next to the hotel. | right/very/so | right next to = 바로 옆. 은행은 호텔 바로 옆이다.
q This phone is ___ better than the old one. | even/very/so | 비교급 강조 → even. 이 전화가 훨씬 낫다.
q ___ employees may enter this room. | Only/Even though/Very | ~만 → Only. 직원만 이 방에 들어갈 수 있다.
q Sales were ___ below our goal. | well/very/so | well below = 훨씬 아래. 매출은 목표에 크게 못 미쳤다.
@ xj9 | so, such, very, too | H13.7
p so + 형용사/부사 + that, such + (a) + 형용사 + 명사 + that은 "너무 ~해서 ~하다"예요. very는 "아주", too는 "지나치게"이고 뒤에 to 동사가 올 수 있어요.
e *so* cold *that* we left | 너무 추워서 떠났다
e *such a* cold day *that* we left | 너무 추운 날이라 떠났다
q The movie was ___ good that I saw it twice. | so/such/very | so + 형용사 + that. 영화가 너무 좋아서 두 번 봤다.
q It was ___ a big order that we needed help. | such/so/too | such a + 형용사 + 명사 + that. 주문이 너무 커서 도움이 필요했다.
q This box is ___ heavy to lift. | too/so/such | too ~ to. 이 상자는 너무 무거워서 못 든다.
q They worked so ___ that they finished early. | quickly/quick/quickness | worked를 꾸밈 → 부사. 아주 빨리 일해서 일찍 끝냈다.
@ xj10 | also와 either, later와 ahead | H13.8
p "~도": also는 문장 중간, too와 as well은 끝, 부정문 끝에는 either. "나중에": later(two days later), thereafter(그 후로), later in the day. "앞으로": ahead of(~보다 앞서), forward(앞쪽으로), backward(뒤로).
e I don't like it *either*. | 나도 그것을 좋아하지 않는다.
e *ahead of* schedule | 일정보다 빨리
q She speaks French, and she ___ speaks German. | also/too/either | 문장 중간 → also. 그녀는 독일어도 한다.
q He didn't come, and his wife didn't ___. | either/too/also | 부정문 끝 → either. 그의 아내도 오지 않았다.
q The work was finished ahead ___ schedule. | of/to/for | ahead of schedule = 예정보다 빨리. 일이 예정보다 빨리 끝났다.
q The order came three days ___. | later/thereafter/ahead of | 숫자 + later. 주문품은 사흘 뒤에 왔다.
# 11. 전치사
@ xp7 | 때와 기간 총정리 | H14.2
p 시점과 함께: since(부터 지금까지), from(부터), until/by(까지), before, after. 기간과 함께: for, during, over(동안 내내), within(이내), in(지나서), throughout(내내).
e *within* two days / *in* two days | 이틀 안에 / 이틀 뒤에
e *from* May *to* July | 5월부터 7월까지
q Please pay ___ ten days of the order. | within/since/until | 이내 → within. 주문 후 10일 이내에 내세요.
q The shop is open ___ the year. | throughout/since/by | 내내 → throughout. 가게는 1년 내내 연다.
q The museum is open ___ ten to five. | from/since/for | from A to B. 박물관은 10시부터 5시까지 연다.
q Sales have grown ___ the past three years. | over/since/by | over the past ~ = 지난 ~ 동안. 지난 3년간 매출이 늘었다.
@ xp1 | 위, 아래, 사이 | H14.3
p between은 둘 사이, among은 셋 이상 사이예요. beside와 next to는 옆, near는 근처, behind 뒤, in front of 앞, above/over 위, below/under 아래, within은 범위 안, throughout/across는 "전체에 걸쳐"예요.
e *between* A *and* B / *among* the students | A와 B 사이 / 학생들 사이
q The bank is ___ the café and the school. | between/among/within | A and B → between. 은행은 카페와 학교 사이에 있다.
q This song is popular ___ teenagers. | among/between/beside | 셋 이상 무리 → among. 이 노래는 십 대 사이에서 인기다.
q Please wait in front ___ the building. | of/to/at | in front of. 건물 앞에서 기다리세요.
q We have stores ___ the country. | throughout/between/beside | 전체에 걸쳐 → throughout. 전국에 가게가 있다.
@ xp2 | 어느 쪽으로 | H14.4
p to 목적지로, from ~에서, into 안으로, out of 밖으로, across 가로질러, along 따라서, through 통과해서, toward ~을 향해, past 지나서, up/down 위/아래로.
e walk *along* the river | 강을 따라 걷다
e go *through* the tunnel | 터널을 지나가다
q They walked ___ the street to the other side. | across/along/into | 반대편으로 → across. 길을 건너갔다.
q Trees are planted ___ the road. | along/across from it/into | 길을 따라 → along. 길을 따라 나무가 심어져 있다.
q The train went ___ a long tunnel. | through/along with/out | 통과 → through. 기차가 긴 터널을 지났다.
q She came out ___ the office. | of/to/at | out of = ~ 밖으로. 그녀가 사무실에서 나왔다.
@ xp3 | 이유, 빼기, 더하기 | H14.5
p 이유: because of, due to, owing to. 그래도: despite, in spite of. 목적: for. 빼고: except, without, instead of. 더해서: in addition to, besides, as well as. 모두 전치사라 뒤에 명사나 -ing가 와요.
e *due to* bad weather | 나쁜 날씨 때문에
e *in addition to* cooking | 요리하는 것에 더해
q The flight was late ___ fog. | due to/because/in spite of | 뒤에 명사, 이유 → due to. 안개 때문에 늦었다.
q In ___ of the cold, many people came. | spite/despite/addition | in spite of. 추위에도 많은 사람이 왔다.
q In addition to ___ dinner, he washed the dishes. | cooking/cook/cooked | 전치사 to + -ing. 저녁을 하고 설거지까지 했다.
q I'll have tea ___ of coffee. | instead/except/spite | instead of = ~ 대신에. 커피 대신 차를 마실게요.
@ xp4 | ~에 관하여, ~의 | H14.6
p about, on, regarding, concerning, as to, with regard to, in regard to는 모두 "~에 관하여"예요. of는 "~의"인데 the city of Rome(로마라는 도시), one of them(그들 중 하나)처럼 여러 관계를 나타내요.
e questions *regarding* your order | 주문에 관한 질문
q Please call us with questions ___ your bill. | regarding/regard/regards to | ~에 관한 → regarding. 청구서 관련 질문은 전화 주세요.
q We spoke with ___ to the new contract. | regard/regarding/about | with regard to. 새 계약에 관해 이야기했다.
q She wrote a book ___ Korean food. | on/to/at | 주제 → on. 한국 음식에 관한 책을 썼다.
q Two ___ the windows are broken. | of/about/regarding | ~중 → of. 창문 중 두 개가 깨졌다.
@ xp5 | by, with, as, unlike | H14.7
p by는 방법과 차이(by bus, by 10%), with는 도구나 함께 있음, through는 거쳐서, as는 "~로서", like는 "~처럼", unlike는 "~와 달리", against는 "~에 반대하여", given은 "~을 고려하면"이에요.
e pay *by* card / cut *with* a knife | 카드로 내다 / 칼로 자르다
e work *as* a nurse | 간호사로 일하다
q Prices rose ___ 5%. | by/with/as | 차이 → by. 가격이 5% 올랐다.
q He works ___ a translator. | as/like to/by | 자격 → as. 그는 번역가로 일한다.
q She opened the box ___ a knife. | with/by/as | 도구 → with. 칼로 상자를 열었다.
q ___ the old model, this one is very quiet. | Unlike/Against/As | ~와 달리 → Unlike. 옛 모델과 달리 이것은 아주 조용하다.
@ xp6 | 짝으로 다니는 전치사 | H14.8
p 동사: depend on, focus on, comply with, refer to, benefit from, invest in. 형용사: familiar with, similar to, famous for, proud of. 명사: access to, demand for, increase in, effect on, solution to.
e *an increase in* sales | 매출의 증가
e *comply with* the rules | 규칙을 지키다
q The price depends ___ the size. | on/to/with | depend on. 가격은 크기에 달려 있다.
q All staff must comply ___ the rules. | with/to/on | comply with. 전 직원은 규칙을 지켜야 한다.
q Members have access ___ the pool. | to/for/on | access to. 회원은 수영장을 이용할 수 있다.
q There was an increase ___ the number of visitors. | in/at/to | increase in. 방문객 수가 늘었다.
# 12. 접속사와 절
@ xm1 | and, but, or, so, yet, nor | U60 H15.1
p 같은 종류를 나란히 이어요. and 그리고, but/yet 하지만, or 또는, so 그래서, for 왜냐하면, nor ~도 아니다. so와 for는 문장과 문장만 이어요. nor 뒤는 "조동사 + 주어" 순서로 뒤집혀요. 명령문 + or는 "안 그러면"이에요.
e Hurry, *or* you'll be late. | 서둘러, 안 그러면 늦어.
e He didn't call, *nor did he* write. | 전화도 안 했고 편지도 안 했다.
q The food was good, ___ the service was slow. | but/so/or | 반대 → but. 음식은 좋았지만 서비스가 느렸다.
q The road was closed, ___ we took the train. | so/but/or | 결과 → so. 길이 막혀서 기차를 탔다.
q Leave now, ___ you will miss the bus. | or/and/so | 안 그러면 → or. 지금 떠나, 안 그러면 버스를 놓쳐.
q She doesn't drink, nor ___ smoke. | does she/she does/is she | nor 뒤는 뒤집혀요. 술도 안 마시고 담배도 안 피운다.
@ xm2 | 같은 모양끼리 잇기 | U61 H20.1
p and, or, but, than, as로 이어진 말은 모양이 같아야 해요. 명사는 명사끼리, -ing는 -ing끼리, to 동사는 to 동사끼리. to가 반복되면 뒤의 to는 생략할 수 있어요.
e She likes *reading* and *cooking*. | 읽기와 요리를 좋아한다.
e to *open* and *close* | 열고 닫기
q He enjoys swimming and ___. | running/to run/run | -ing끼리. 수영과 달리기를 즐긴다.
q The work must be done quickly and ___. | carefully/careful/care | 부사끼리. 빠르고 조심스럽게 해야 한다.
q You can stay home or ___ with us. | come/coming/came | 원형끼리. 집에 있거나 우리와 가도 된다.
q Her job is to answer calls and ___ guests. | greet/greeting/greeted | to answer와 (to) greet. 전화를 받고 손님을 맞는 일이다.
@ xm3 | both A and B | U62 H15.2
p 짝을 외우세요. both A and B 둘 다, either A or B 둘 중 하나, neither A nor B 둘 다 아닌, not only A but (also) B A뿐 아니라 B도, not A but B A가 아니라 B, A as well as B B뿐 아니라 A도.
e *neither* cheap *nor* good | 싸지도 좋지도 않은
q The hotel is ___ cheap and clean. | both/either/neither | 짝 and → both. 호텔은 싸고 깨끗하다.
q You can pay ___ by card or in cash. | either/both/neither | 짝 or → either. 카드나 현금으로 낼 수 있다.
q Neither the bus ___ the subway runs at 3 a.m. | nor/or/and | 짝 neither → nor. 새벽 3시에는 버스도 지하철도 없다.
q She speaks not only English ___ French. | but also/and/or | 짝 not only → but also. 영어뿐 아니라 프랑스어도 한다.
@ xm4 | 문장 부호 읽기 | F9
p 콤마(,)는 나열하거나 덧붙이는 자리, 콜론(:)은 "즉"으로 목록이나 설명, 세미콜론(;)은 접속사 없이 두 문장을 이을 때, 대시와 괄호는 추가 설명이에요. 콤마만으로는 두 문장을 이을 수 없어요.
e Bring these: *a pen and paper*. | 이것을 가져오세요: 펜과 종이.
e It was late; we went home. | 늦었다. 그래서 집에 갔다.
q You need two things ___ a photo and a card. | :/;/. | 목록을 소개 → 콜론. 두 가지가 필요하다: 사진과 카드.
q I like tea ___ my wife likes coffee. | ;/,/: only | 접속사 없이 두 문장 → 세미콜론. 나는 차를, 아내는 커피를 좋아한다.
q Mr. Ko ___ the owner, lives upstairs. | ,/;/: | 뒤에도 콤마가 있는 덧붙인 설명 → 콤마. 주인인 고 씨는 위층에 산다.
@ xm5 | ~할 때, ~하자마자 | U73 U74 H17.1 H17.2
p when 때, while 동안, before/after, until 까지, since 이후로, as soon as/once 하자마자, by the time ~할 때쯤에는, whenever 할 때마다. 시간을 말하는 이런 절에서는 미래도 현재형을 써요. no sooner ~ than도 "하자마자"예요.
e *as soon as* he *arrives* | 그가 도착하자마자
e *Every time* I go there, it rains. | 갈 때마다 비가 온다.
q Please call me ___ you get home. | as soon as/during/until now | 하자마자 → as soon as. 집에 도착하자마자 전화해.
q By the time we arrived, the show ___. | had started/starts/will start | 도착보다 먼저 → had p.p. 도착했을 때는 공연이 시작한 뒤였다.
q I will wait until she ___. | comes/will come/came | 시간 절은 현재형. 그녀가 올 때까지 기다리겠다.
q ___ he moved here, he has been happy. | Since/While/By | 뒤에 현재완료 → Since. 이사 온 뒤로 그는 행복하다.
@ xm6 | 이유, 목적, 결과 | U75 U79 H17.4
p 이유: because, since, as, now that(이제 ~이니까). 목적: so that ~ can, in order that(~하도록). 결과: so ~ that, such ~ that(너무 ~해서). 조심: in case는 "~할 경우에 대비해서"예요.
e Speak up *so that* we *can* hear you. | 들리도록 크게 말해 주세요.
e *Now that* it's over, | 이제 끝났으니
q Write it down ___ you don't forget. | so that/because of/despite | 목적 → so that. 잊지 않도록 적어 두세요.
q ___ you are here, let's begin. | Now that/So that/Despite | 이제 ~이니까 → Now that. 이제 오셨으니 시작합시다.
q Take an umbrella ___ it rains. | in case/so that/although | 대비 → in case. 비가 올지 모르니 우산을 가져가.
q The line was ___ long that we left. | so/such/very | so + 형용사 + that. 줄이 너무 길어서 떠났다.
@ xm7 | ~하면, ~하는 한 | U76 H17.3
p if 만약, unless ~하지 않으면, as long as ~하는 한, provided/providing (that) ~라면, once 일단 ~하면, in case ~할 경우. 앞으로의 일이어도 현재형을 써요.
e *as long as* you *return* it | 돌려주기만 하면
e *provided that* the weather *is* good | 날씨가 좋다면
q You can borrow my car as ___ as you drive carefully. | long/far/soon | as long as = ~하는 한. 조심히 몰기만 하면 빌려도 된다.
q ___ you pay today, you will lose your seat. | Unless/If/Once | 안 내면 → Unless. 오늘 내지 않으면 자리를 잃는다.
q We will hold the picnic ___ that it doesn't rain. | provided/despite/because | provided that = ~라면. 비가 안 오면 소풍을 간다.
q Once you ___ the form, click "Send." | complete/will complete/completing | 조건 절은 현재형. 양식을 다 쓰면 보내기를 누르세요.
@ xm8 | ~이지만, ~인 반면 | U77 U78 F12
p although, though, even though는 실제 일이고, even if는 "설령 ~라도"라는 가정이에요. while, whereas는 "~인 반면"이에요. whether A or B는 "A이든 B이든", 형용사 + as/though + 주어 + 동사도 "~이지만"이에요.
e *Even though* it is raining | 비가 오는데도 (실제로 옴)
e *Even if* it rains | 설령 비가 오더라도 (모름)
q ___ he is rich, he lives simply. | Even though/Even if not/Because | 실제 → Even though. 부자인데도 검소하게 산다.
q I will go ___ it snows tomorrow. | even if/because/despite | 설령 → even if. 내일 눈이 와도 갈 것이다.
q I like coffee, ___ my sister likes tea. | while/unless/so that | 반면 → while. 나는 커피를, 언니는 차를 좋아한다.
q Tired ___ she was, she kept working. | as/so/but | 형용사 + as + 주어 + 동사 = 비록 ~이지만. 피곤했지만 계속 일했다.
@ xm9 | as의 여러 뜻 | U80 F13
p as는 "~할 때, ~하면서, ~이므로, ~처럼, ~한 대로"로 읽혀요. 뒤에 명사만 오면 전치사 "~로서"예요. as if는 "마치 ~처럼", the way도 "~하는 대로"예요. in the event that(~할 경우)처럼 명사와 that이 붙은 접속사도 있어요.
e *As* I said, | 내가 말했듯이
e Do *as* you like. | 하고 싶은 대로 해.
q Please do ___ I told you. | as/so/like that of | ~한 대로 → as. 내가 말한 대로 하세요.
q She works ___ a guide on weekends. | as/if/so | ~로서 → as. 주말에 안내원으로 일한다.
q It looks as ___ it will rain. | if/so/that | as if = 마치 ~처럼. 비가 올 것 같다.
q In the event ___ the alarm sounds, use the stairs. | that/of/what | in the event that + 주어 + 동사. 경보가 울리면 계단을 이용하세요.
@ xm10 | whenever, wherever, however | H17.5
p whenever 언제든, wherever 어디든, however + 형용사/부사 "아무리 ~해도". 뒤 문장은 완전하고, 이 절을 빼도 문장이 성립해요.
e *However hard* it is, | 아무리 어려워도
e *wherever* you go | 어디를 가든
q ___ expensive it is, I will buy it. | However/Whenever/Wherever | 아무리 ~해도 → However + 형용사. 아무리 비싸도 살 것이다.
q You can call me ___ you have a question. | whenever/however/whatever | 언제든 → whenever. 질문이 있으면 언제든 전화해.
q ___ you live, you can use this service. | Wherever/However/Whatever | 어디든 → Wherever. 어디에 살든 이 서비스를 쓸 수 있다.
q However ___ he runs, he can't catch the bus. | fast/fastness/faster than | however + 부사. 아무리 빨리 뛰어도 버스를 못 잡는다.
@ xm11 | that과 whether | H18.3
p 확실한 내용은 that, "~인지 아닌지"는 whether나 if예요. 주어 자리, 전치사 뒤, or not 바로 앞, to 앞에서는 whether만 돼요.
e I know *that* he is honest. | 그가 정직하다는 것을 안다.
e I wonder *whether* he is honest. | 그가 정직한지 궁금하다.
q I'm not sure ___ the store is open. | whether/what/that of | ~인지 → whether. 가게가 열었는지 잘 모르겠다.
q We haven't decided ___ to move. | whether/if/that | to 앞에는 whether만. 이사할지 결정하지 않았다.
q The fact is ___ we need more time. | that/if/what | 확실한 내용, 완전한 문장 → that. 사실은 시간이 더 필요하다는 것이다.
q Please ask him ___ he can come. | if/that/what | ~인지 물어보다 → if. 올 수 있는지 물어보세요.
@ xm12 | 의문사로 만든 덩어리 | H18.4
p who, what, which, when, where, how, why가 문장 안에 들어가면 "주어 + 동사" 순서예요. 묻는 문장처럼 뒤집지 않아요. how to, what to처럼 to 동사와도 써요.
e I know *where he lives*. (where does he live X) | 그가 사는 곳을 안다.
e *how to* use it | 그것을 쓰는 방법
q Do you know where the station ___? | is/is it/does | 주어 + 동사 순서. 역이 어디인지 아세요?
q Please tell me ___ the meeting starts. | when/what/who | 언제 → when. 회의가 언제 시작하는지 알려 주세요.
q The guide explains ___ to use the machine. | how/what/who | how to = ~하는 방법. 안내서는 기계 사용법을 설명한다.
q I don't know ___ bag this is. | whose/who/when | 누구의 → whose + 명사. 누구 가방인지 모른다.
@ xm13 | what과 that | U69 H18.6
p what 뒤에는 주어나 목적어가 빠진 문장이 오고, "~하는 것"이에요. that 뒤에는 빠진 것 없는 완전한 문장이 와요. what 앞에는 꾸밈 받을 명사가 없어요.
e *What I want* is rest. | 내가 원하는 것은 휴식이다. (want의 목적어 없음)
e I know *that he left*. | 그가 떠났다는 것을 안다. (완전함)
q ___ she said surprised us. | What/That/Which one | said의 목적어 없음 → What. 그녀가 말한 것이 우리를 놀라게 했다.
q I believe ___ the plan will work. | that/what/which | 뒤가 완전함 → that. 그 계획이 통할 것이라 믿는다.
q This is not ___ I ordered. | what/that/whose | ordered의 목적어 없음, 앞에 명사 없음 → what. 이건 내가 주문한 것이 아니다.
q The problem is ___ we have no money. | that/what/which | 뒤가 완전함 → that. 문제는 돈이 없다는 것이다.
@ xm14 | whoever, whatever, whichever | U70 H18.5
p whoever ~하는 누구든, whatever ~하는 무엇이든, whichever ~하는 어느 것이든(정해진 것 중). 뒤 문장에 주어나 목적어가 빠져 있고, 앞에 명사가 없어요.
e *Whoever* comes first wins. | 먼저 오는 누구든 이긴다.
e Take *whatever* you need. | 필요한 것은 무엇이든 가져가.
q ___ finishes first will get a prize. | Whoever/Whatever time/However | 끝내는 "누구든", 주어 없음 → Whoever. 먼저 끝내는 사람이 상을 받는다.
q You may eat ___ you like. | whatever/however/whenever that | like의 목적어 없음 → whatever. 좋아하는 것은 무엇이든 먹어도 된다.
q Choose ___ color you like, red or blue. | whichever/whoever/however | 정해진 것 중 → whichever. 빨강이든 파랑이든 마음에 드는 색을 고르세요.
q Give this ticket to ___ wants it. | whoever/whomever is/whatever | wants의 주어 자리 → whoever. 원하는 누구에게든 이 표를 주세요.
# 13. 관계사
@ xn1 | 사람과 물건을 설명하기 | U64 H16.1 H16.2
p 명사 뒤에 문장을 붙여 설명해요. 뒤에 동사가 오면(주어가 없으면) 사람 who, 물건 which, 둘 다 that. 뒤에 "명사 + 동사"가 오고 "~의"라는 뜻이면 whose예요. 관계사절은 명사를 꾸미는 거품이라 빼도 문장이 돼요.
e the clerk *who helped* me | 나를 도와준 점원
e a store *whose prices* are low | 가격이 낮은 가게
q The company ___ makes this toy is in Busan. | that/who/whose | 물건/회사, 뒤에 동사 → that. 이 장난감을 만드는 회사는 부산에 있다.
q I met a woman ___ husband is a pilot. | whose/who/which | 여자"의" 남편 → whose. 남편이 조종사인 여자를 만났다.
q Employees who ___ late must sign this book. | arrive/arriving/to arrive | who 뒤에 동사. 늦는 직원은 이 장부에 서명해야 한다.
q The seat ___ is near the window is taken. | which/who/whose | 물건, 뒤에 동사 → which. 창가 자리는 찼다.
@ xn2 | 목적어가 빠진 관계사와 생략 | U65 U67
p 뒤에 "주어 + 동사"가 오고 목적어가 빠졌으면 who(m), which, that이에요. 이때는 통째로 생략할 수 있어요. 그래서 "명사 + 주어 + 동사"가 바로 이어지면 관계사가 숨은 거예요. "주격 관계대명사 + be"도 함께 생략돼요.
e the book *(that) I bought* | 내가 산 책
e the man *(who is) standing* there | 저기 서 있는 남자
q The movie ___ last night was great. | we saw/saw we/we saw it | that이 생략된 모양, 목적어 it은 빼요. 어젯밤 본 영화는 훌륭했다.
q The people ___ we invited are here. | whom/whose/which | 사람, 목적어 빠짐 → whom. 초대한 사람들이 왔다.
q This is the laptop ___ I want. | which/whose/who | 물건, 목적어 빠짐 → which. 이것이 내가 원하는 노트북이다.
q The products ___ in this box are fragile. | packed/pack/are packed | (which are)가 생략됨 → packed. 이 상자에 담긴 제품은 깨지기 쉽다.
@ xn3 | where, when, why | U66 F10 H16.4
p 장소 뒤 where, 때 뒤 when, 이유 뒤 why. 뒤 문장이 완전하면 관계부사, 주어나 목적어가 빠졌으면 which나 that이에요. 장소라고 무조건 where가 아니에요! the way와 how는 둘 중 하나만 써요.
e the hotel *where* we stayed | 우리가 묵은 호텔 (완전)
e the hotel *which* we like | 우리가 좋아하는 호텔 (목적어 빠짐)
q This is the office ___ I work. | where/which/who | 뒤가 완전 → where. 여기가 내가 일하는 사무실이다.
q This is the city ___ I visited last year. | which/where/when | visited의 목적어 빠짐 → which. 작년에 방문한 도시다.
q Monday is the day ___ we are busiest. | when/which/where | 때, 뒤가 완전 → when. 월요일은 가장 바쁜 날이다.
q Tell me the reason ___ you are late. | why/which/how | 이유 → why. 늦은 이유를 말해 줘.
@ xn4 | in which, most of whom | H16.3
p 관계대명사 앞에 전치사가 올 수 있어요. 어떤 전치사인지는 뒤 동사나 앞 명사가 정해요. 전치사 뒤에는 that과 who를 못 쓰고 which, whom만 써요. "대부분 ~인"은 most of whom, some of which처럼 말해요.
e the room *in which* we met | 우리가 만난 방
e ten guests, *most of whom* are doctors | 손님 열 명, 그중 대부분은 의사
q The company for ___ I work is large. | which/that/who | 전치사 뒤 → which. 내가 일하는 회사는 크다.
q We have 30 employees, some of ___ work at night. | whom/who/them | 두 문장을 이어야 하고 전치사 뒤 → whom. 직원 30명 중 몇 명은 밤에 일한다.
q The chair ___ which he is sitting is broken. | on/for/with | sit on → on which. 그가 앉은 의자는 부서졌다.
q She has two cars, both of ___ are old. | which/them/that | 이어 주는 말이 필요 → which. 차 두 대가 있는데 둘 다 오래됐다.
@ xn5 | 멀리 떨어진 설명 | U68
p 관계사절이 꾸미는 명사가 바로 앞에 없을 때가 있어요. 사이에 전치사구나 짧은 동사가 끼어들기 때문이에요. 동사의 수와 뜻을 보고 진짜 짝을 찾으세요.
e a *man* in our team *who speaks* Thai | 태국어를 하는 우리 팀 남자
e The *day* will come *when* we meet. | 우리가 만날 날이 올 것이다.
q I know a girl in my class who ___ five languages. | speaks/speak/speaking | 진짜 짝은 a girl → 단수. 5개 국어를 하는 우리 반 여자아이를 안다.
q The books on the desk that ___ blue covers are mine. | have/has/having | 진짜 짝은 books → 복수. 책상 위 파란 표지 책들은 내 것이다.
q The time has come ___ we must decide. | when/which/who | 진짜 짝은 The time → when. 결정해야 할 때가 왔다.
@ xn6 | 콤마 뒤의 관계사 | U71 U72 F11
p 콤마가 있으면 앞 명사에 정보를 덧붙이는 거예요. "그런데 그는, 그런데 그것은"으로 이어 읽으세요. that은 못 써요. , which는 앞 문장 전체를 받을 수도 있어요. , where는 "그리고 거기서", , when은 "그리고 그때"예요.
e my brother, *who* lives in Paris, | 내 형은, 파리에 사는데,
e He was late, *which* made her angry. | 그가 늦었고, 그것이 그녀를 화나게 했다.
q Mr. Woo, ___ joined us in May, is very kind. | who/that/which | 사람, 콤마 뒤 that 불가 → who. 5월에 들어온 우 씨는 아주 친절하다.
q The show was canceled, ___ disappointed many fans. | which/that/what | 앞 문장 전체를 받음 → which. 공연이 취소되어 많은 팬이 실망했다.
q We went to Jeju, ___ we stayed for a week. | where/which/that | 그리고 거기서, 뒤가 완전 → where. 제주에 가서 일주일을 머물렀다.
q Our main office, ___ is in Seoul, has 200 workers. | which/that/where | 뒤에 동사, 콤마 → which. 서울에 있는 본사에는 직원이 200명 있다.
# 14. 짝을 부르는 동사
@ xo1 | A from B, A for B | U81 U82
p from: prevent/stop/keep A from -ing(~하지 못하게 막다), distinguish A from B(구별하다), protect A from B(보호하다). for: thank/blame/praise A for B(~에 대해 감사/비난/칭찬하다), exchange A for B(교환하다), mistake A for B(착각하다).
e prevent people *from entering* | 사람들이 못 들어오게 막다
e thank you *for* your help | 도움에 감사하다
q The noise kept me ___ sleeping. | from/for/to | keep A from -ing. 소음 때문에 못 잤다.
q Thank you ___ your patience. | for/from/of | thank A for B. 기다려 주셔서 감사합니다.
q I'd like to exchange this shirt ___ a larger one. | for/from/with | exchange A for B. 이 셔츠를 더 큰 것으로 바꾸고 싶어요.
q This coat protects you ___ the wind. | from/for/of | protect A from B. 이 외투는 바람을 막아 준다.
@ xo2 | A as B, A of B | U83 U84
p as: regard/view/see/describe/recognize A as B(A를 B로 여기다, 묘사하다, 인정하다). of: inform/remind/notify A of B(A에게 B를 알리다, 상기시키다), rob A of B(빼앗다), accuse A of B(고발하다), assure A of B(보장하다).
e regard him *as* a leader | 그를 지도자로 여기다
e remind me *of* the date | 나에게 날짜를 상기시키다
q Please inform us ___ any changes. | of/as/to | inform A of B. 변경 사항을 알려 주세요.
q She is regarded ___ the best doctor in town. | as/of/for | regard A as B의 수동. 그녀는 동네 최고의 의사로 여겨진다.
q This song reminds me ___ my school days. | of/as/for | remind A of B. 이 노래는 학창 시절을 떠올리게 한다.
q He described the trip ___ a disaster. | as/of/with | describe A as B. 그는 그 여행을 재앙이라고 했다.
@ xo3 | A to B, A with B | U85 U86
p to: add A to B(더하다), attribute/owe A to B(~ 덕분으로 돌리다), compare A to B(비유), prefer A to B(더 좋아하다), limit A to B(제한). with: provide/supply A with B(제공), replace A with B(교체), compare A with B(비교), fill A with B(채우다), help A with B.
e provide guests *with* towels = provide towels *for* guests | 손님에게 수건을 제공하다
e prefer tea *to* coffee | 커피보다 차를 좋아하다
q The hotel provides guests ___ free breakfast. | with/to/for | provide 사람 with 물건. 호텔은 무료 아침을 준다.
q I prefer trains ___ buses. | to/than/with | prefer A to B. 버스보다 기차가 좋다.
q Please replace the old battery ___ a new one. | with/to/for | replace A with B. 헌 배터리를 새것으로 바꾸세요.
q He owes his success ___ his parents. | to/with/for | owe A to B. 그의 성공은 부모님 덕분이다.
# 15. 비교
@ xq1 | ~만큼 | U87 U88 H19.1
p as + 원래 모양 + as는 "~만큼"이에요. 형용사인지 부사인지는 as를 빼고 정하세요. not as ~ as는 "~만큼은 아니다", twice as ~ as는 "두 배", as ~ as possible은 "가능한 한"이에요. the same ~ as도 함께 외우세요.
e *as fast as* a train | 기차만큼 빠른
e *twice as big as* | 두 배 큰
q This room is as ___ as that one. | large/larger/largest | as + 원래 모양 + as. 이 방은 저 방만큼 크다.
q Please reply as soon as ___. | possible/possibly/possibility | as soon as possible = 가능한 한 빨리. 가능한 한 빨리 답해 주세요.
q She works as ___ as her boss. | hard/harder/hardly | works를 꾸미는 부사 hard. 상사만큼 열심히 일한다.
q My phone is the same color ___ yours. | as/than/like to | the same ~ as. 내 전화는 네 것과 같은 색이다.
@ xq2 | ~보다 더 | U89 U90 H19.2
p 짧은 말은 -er, 긴 말은 more, 뒤에는 than이 와요. "훨씬"은 much, even, far, still, a lot이고 very는 안 돼요. the 비교급 ~, the 비교급 ~은 "~할수록 더 ~하다", 비교급 and 비교급은 "점점 더"예요.
e *much cheaper than* | ~보다 훨씬 싼
e *The more* you read, *the better* you write. | 많이 읽을수록 잘 쓴다.
q The new model is ___ than the old one. | lighter/light/lightest | than → 비교급. 새 모델이 더 가볍다.
q This hotel is ___ more expensive. | much/very/so | 비교급 강조 → much. 이 호텔이 훨씬 비싸다.
q The earlier you book, the ___ you pay. | less/least/little | the 비교급, the 비교급. 일찍 예약할수록 덜 낸다.
q It is getting ___ and colder. | colder/cold/coldest | 비교급 and 비교급. 점점 추워진다.
@ xq3 | no more than, not more than | U91 U92
p no more than 겨우(= only), no less than ~만큼이나(= as many as), not more than 많아야, not less than 적어도. A is no more B than C is D는 "C가 D가 아니듯 A도 B가 아니다"예요. more than은 "~ 이상", less than은 "~보다 적은"이에요.
e *no more than* 5 dollars | 겨우 5달러
e *no less than* 500 people | 500명이나
q It took ___ more than five minutes. It was very quick. | no/not less/much | 겨우 → no more than. 겨우 5분 걸렸다.
q "No less than 1,000 people came" means ___. | 천 명이나 왔다/천 명도 안 왔다/많아야 천 명 왔다 | no less than = ~만큼이나. 많다고 놀라는 말이에요.
q "Not more than three days" means ___. | 길어야 3일/적어도 3일/3일이나 | not more than = 많아야. at most와 같아요.
q "Not less than $50" means ___. | 적어도 50달러/겨우 50달러/많아야 50달러 | not less than = 적어도. at least와 같아요.
@ xq4 | 가장 ~한 | U93 H19.3
p the + -est 또는 the most ~예요. 뒤에 of, in, ever, possible, 관계사절이 자주 와요. one of the + 최상급 + 복수명사, the second largest(두 번째로 큰)도 외우세요. 비교급 + than any other + 단수명사도 "가장 ~하다"는 뜻이에요.
e *the oldest* building *in* the city | 도시에서 가장 오래된 건물
e *one of the best* restaurants | 최고의 식당 중 하나
q This is the ___ store in town. | biggest/bigger/big | the, in town → 최상급. 동네에서 가장 큰 가게다.
q He is one of the most famous ___ in Korea. | singers/singer/sing | one of the 최상급 + 복수. 한국에서 가장 유명한 가수 중 하나다.
q It was the best meal I have ___ had. | ever/never/yet | 최상급 + ever. 지금까지 먹은 최고의 식사였다.
q Mt. Halla is higher than any other ___ in South Korea. | mountain/mountains/the mountain | any other + 단수. 한라산은 남한의 어떤 산보다 높다.
@ xq5 | 비교가 들어간 굳은 표현 | F14 H19.4
p at least 적어도, at most 많아야, no longer 더는 ~않다, no later than 늦어도 ~까지, rather than ~보다는, other than ~ 말고, more or less 대략, not so much A as B A라기보다 B, at the latest 늦어도, had better ~하는 편이 낫다.
e *no later than* Friday | 늦어도 금요일까지
e *rather than* driving | 운전하기보다는
q Please send it no ___ than May 1. | later/latest/late | no later than = 늦어도 ~까지. 늦어도 5월 1일까지 보내세요.
q He no ___ works here. | longer/long/more long | no longer = 더는 ~않다. 그는 더는 여기서 일하지 않는다.
q You need at ___ two photos. | least/less/little | at least = 적어도. 사진이 적어도 두 장 필요하다.
q I'd like to walk ___ than take a taxi. | rather/other/more or | rather than = ~보다는. 택시보다는 걷고 싶다.
# 16. 특별한 문장
@ xs1 | 순서가 뒤집힌 문장 | U94 H20.2
p 부정하는 말(never, rarely, not only, hardly)이나 only + 때/장소가 맨 앞에 오면 "조동사 + 주어 + 동사" 순서가 돼요. so/neither + 조동사 + 주어는 "~도 그렇다/아니다"예요. 장소가 앞에 오면 동사가 주어 앞에 와요.
e *Never have I* seen it. | 그것을 본 적이 없다.
e *So do I.* / *Neither do I.* | 나도 그래. / 나도 안 그래.
q Never ___ such a big fish. | have I seen/I have seen/I saw | 부정어가 앞 → 뒤집기. 그렇게 큰 물고기는 본 적이 없다.
q Only after the meeting ___ the news. | did we hear/we heard/heard we | only + 때가 앞 → 뒤집기. 회의가 끝나고야 소식을 들었다.
q "I don't like fish." "Neither ___." | do I/I do/am I | neither + 조동사 + 주어. 나도 안 좋아해.
q Attached ___ the files you asked for. | are/is/be | Attached are + 복수 주어. 요청하신 파일을 첨부합니다.
@ xs2 | 힘주어 말하기 | U95
p It is ~ that은 "바로 ~이다"로 한 부분을 강조해요. It is ~ that을 빼도 문장이 되면 강조예요. do/does/did + 동사원형은 "정말 ~하다", the very + 명사는 "바로 그", at all은 부정을 강조해요.
e *It was Tom that* broke it. | 그것을 깬 사람은 바로 톰이다.
e I *do* like it. | 정말 좋아해.
q It was yesterday ___ I met her. | that/what/which one | It was ~ that 강조. 그녀를 만난 건 바로 어제였다.
q She did ___ me, but I was asleep. | call/called/calling | did + 원형 = 정말 ~했다. 정말 전화했는데 내가 자고 있었다.
q This is the ___ book I was looking for. | very/so/much | the very = 바로 그. 내가 찾던 바로 그 책이다.
q I'm not tired at ___. | all/least/most | not at all = 전혀. 전혀 피곤하지 않다.
@ xs3 | 빠진 말 채워 읽기 | U96 U97
p 반복되는 말은 빼요. to만 남기거나(대부정사), do만 남기거나, "주어 + be"를 빼요. 또 A(X + Y)B처럼 한 말이 두 곳에 함께 걸리기도 해요. 빠진 자리에 앞의 말을 넣어 보세요.
e I wanted to go, but I couldn't *(go)*. | 가고 싶었지만 못 갔다.
e while *(she was)* sleeping | 자는 동안
e the first *and* last *day* | 첫날과 마지막 날
q You can come with us if you want ___. | to/it to/do | to come에서 come 생략. 원하면 같이 가도 돼.
q He runs faster than I ___. | do/am/to | run 대신 do. 그는 나보다 빨리 달린다.
q If ___, please call us at once. | possible/possibly/it possible | if (it is) possible. 가능하면 바로 전화 주세요.
q We can, and ___, finish this today. | will/to/are | can finish and will finish에서 finish를 함께 써요. 오늘 끝낼 수 있고 끝낼 것이다.
@ xs4 | 끼운 말과 같은 말 | U98 U99
p 콤마나 대시 사이의 I think, however, if any 같은 끼운 말은 괄호로 묶고 읽으세요. 명사 옆에 콤마로 붙은 명사는 "즉 ~인"이라는 같은 말(동격)이에요. the fact that, the news that의 that절도 앞 명사의 내용이에요.
e Mr. Pi, *our new chef*, | 우리 새 요리사 피 씨
e *the fact that* he left | 그가 떠났다는 사실
q The news ___ the factory will close shocked us. | that/which/what | 소식의 내용, 뒤가 완전 → that. 공장이 닫는다는 소식에 충격을 받았다.
q Ms. Ga, ___ of the team, will speak first. | the leader/leads/leading by | 콤마 사이 같은 사람 → 명사. 팀 리더인 가 씨가 먼저 말한다.
q This plan, I think, ___ too expensive. | is/are/being | (I think)를 빼면 This plan is. 이 계획은 너무 비싼 것 같다.
q There are few mistakes, if ___, in this report. | any/some/not | if any = 있다 해도. 이 보고서에는 실수가 거의 없다.
@ xs5 | 부정의 종류 | U100 F15
p not + all/every/always/both는 "모두 ~인 것은 아니다"(일부만)예요. 전부 아니면 none, never, neither, not ~ any를 써요. not A until B는 "B하고서야 A하다", far from, anything but, fail to, hardly, too ~ to도 뜻이 부정이에요.
e *Not all* birds can fly. | 모든 새가 나는 것은 아니다.
e *cannot* be *too* careful | 아무리 조심해도 지나치지 않다
q "Not every store is open" means ___. | 일부는 닫았다/모두 닫았다/모두 열었다 | not every = 모두 ~인 것은 아니다.
q He is far ___ honest. | from/to/of | far from = 전혀 ~ 아닌. 그는 전혀 정직하지 않다.
q I didn't know the answer ___ he told me. | until/since/by | not ~ until = ~하고서야. 그가 말해 주고서야 알았다.
q She failed ___ the exam. | to pass/passing/pass | fail to = ~하지 못하다. 시험에 합격하지 못했다.
@ xs6 | 물건이 주어인 문장 | U101
p 영어는 물건이나 일을 주어로 자주 써요. 우리말로는 주어를 "~ 때문에, ~ 덕분에, ~하면"처럼 부사로 바꾸고, 목적어인 사람을 주어로 읽으면 자연스러워요.
e *The rain* kept us home. | 비 때문에 우리는 집에 있었다.
e *This road* takes you to the station. | 이 길로 가면 역이 나온다.
q "The money enabled him to study abroad" means ___. | 그 돈 덕분에 유학할 수 있었다/돈을 벌려고 유학했다/돈이 없어 유학을 못 했다 | enable A to = ~ 덕분에 A가 ~할 수 있다.
q "What made you change your mind?" means ___. | 왜 마음을 바꿨니?/무엇을 바꿨니?/누가 바꿨니? | 무엇이 ~하게 했나 = 왜.
q The storm prevented the ship ___ leaving. | from/to/for | prevent A from -ing. 폭풍 때문에 배가 떠나지 못했다.
`;
const VOCAB = `
# 파트 5 어휘
@ v1 | 어휘 문제: 동사 | V1
p 뜻이 맞는 동사를 고르는 문제예요. 뒤에 오는 목적어와 어울리는지 보세요. 함께 다니는 말을 덩어리로 외우면 빨라요.
e *conduct* a survey | 설문을 하다
e *meet* a deadline | 마감을 지키다
e *address* a problem | 문제를 다루다
q The company will ___ a survey of its customers. | conduct/arrive/remain/belong | conduct a survey. 회사는 고객 설문을 할 것이다.
q We worked late to ___ the deadline. | meet/greet/see/visit | meet the deadline. 마감을 지키려고 늦게까지 일했다.
q The manager will ___ the problem at the meeting. | address/dress/arrive/live | address = 다루다. 관리자가 회의에서 문제를 다룰 것이다.
q Please ___ your seats by May 1. | reserve/resign/retire/result | reserve = 예약하다. 5월 1일까지 자리를 예약하세요.
@ v2 | 어휘 문제: 명사 | V2
p 빈칸 앞뒤의 동사, 형용사와 어울리는 명사를 고르세요.
e take *advantage* of | ~을 이용하다
e place an *order* | 주문하다
e at no additional *charge* | 추가 요금 없이
q Take ___ of this special offer today. | advantage/benefit to/profits/interest rate | take advantage of. 이 특별 할인을 이용하세요.
q Delivery is available at no additional ___. | charge/change/chance/choice | charge = 요금. 추가 요금 없이 배달됩니다.
q Members have ___ to the gym all day. | access/success/excess/process | have access to. 회원은 하루 종일 체육관을 쓸 수 있다.
q The museum attracts visitors from a wide ___ of countries. | range/rage/rate/rank | a wide range of = 다양한. 여러 나라에서 온다.
@ v3 | 어휘 문제: 형용사 | V3
p 꾸미는 명사와 뜻이 어울리는지 보세요.
e a *valid* ticket | 유효한 표
e *prompt* service | 신속한 서비스
e *further* information | 추가 정보
q You need a ___ passport to travel. | valid/vast/vivid/vague | valid = 유효한. 여행하려면 유효한 여권이 필요하다.
q Thank you for your ___ reply. | prompt/broken/empty/narrow | prompt = 신속한. 빠른 답장 감사합니다.
q For ___ information, visit our Web site. | further/farther than/deep/tall | further information = 추가 정보. 더 자세한 것은 웹사이트를 보세요.
q The ___ version of the report will be ready on Monday. | final/finally/finance/finite | final = 최종의. 최종 보고서는 월요일에 준비된다.
@ v4 | 어휘 문제: 부사 | V4
p 꾸미는 동사와 짝이 되는 부사를 외우세요.
e rise *sharply* | 급격히 오르다
e arrive *promptly* | 제때 도착하다
e *approximately* 50 people | 약 50명
q The hall can hold ___ 300 people. | approximately/kindly/sharply/quietly | 숫자 앞 "약" → approximately. 홀에는 약 300명이 들어간다.
q Oil prices rose ___ last month. | sharply/kindly/politely/patiently | rise sharply. 지난달 기름값이 급등했다.
q The two stores opened ___, on the same day. | simultaneously/separately/seldom/formerly | 같은 날 → simultaneously(동시에). 두 가게가 동시에 열었다.
q Ms. Bang was ___ a teacher, but now she is a writer. | formerly/shortly/soon/newly | 예전에 → formerly. 방 씨는 예전에 교사였다.
@ v5 | 형용사가 든 어구 | V5
p 형용사와 전치사를 한 덩어리로 외우세요.
e be *consistent with* | ~와 일치하다
e be *equipped with* | ~을 갖추다
e be *compatible with* | ~와 호환되다
q The rooms are ___ with air conditioning. | equipped/eligible/aware/likely | be equipped with. 방에는 에어컨이 갖춰져 있다.
q This printer is ___ with all computers. | compatible/capable/responsible/proud | be compatible with. 이 프린터는 모든 컴퓨터와 호환된다.
q Your report is not consistent ___ the data. | with/of/for/at | be consistent with. 보고서가 자료와 맞지 않는다.
q She is ___ about her new job. | enthusiastic/equal/subject/due | enthusiastic about = ~에 열정적인. 새 일에 열심이다.
@ v6 | 동사 + 전치사 | V6
p 동사 뒤에 정해진 전치사가 와요.
e *account for* | 설명하다, 차지하다
e *enroll in* | 등록하다
e *specialize in* | 전문으로 하다
q You can ___ in the class online. | enroll/roll/enjoy/enter | enroll in = 등록하다. 온라인으로 수업에 등록할 수 있다.
q Our firm specializes ___ tax law. | in/to/for/at | specialize in. 우리 회사는 세법 전문이다.
q Online orders account ___ half of our sales. | for/to/in/with | account for = 차지하다. 온라인 주문이 매출의 절반이다.
q Please refer ___ page 10. | to/in/for/with | refer to = 참고하다. 10쪽을 참고하세요.
@ v7 | 동사 + 부사 | V7
p 두 단어가 붙어 새 뜻이 돼요.
e *fill out* a form | 양식을 작성하다
e *call off* a meeting | 회의를 취소하다
e *carry out* a plan | 계획을 실행하다
q Please fill ___ this form in pen. | out/off/up to/away | fill out = 작성하다. 펜으로 양식을 작성하세요.
q The game was called ___ because of rain. | off/on/up/in | call off = 취소하다. 비로 경기가 취소되었다.
q We ran ___ of paper this morning. | out/off/down/away | run out of = 다 떨어지다. 아침에 종이가 떨어졌다.
q Please turn ___ the lights when you leave. | off/away/out of/over to | turn off = 끄다. 나갈 때 불을 끄세요.
@ v8 | 명사가 든 어구 | V8
p 앞뒤 전치사까지 한 덩어리예요.
e *in advance* | 미리
e *on behalf of* | ~을 대표해서
e *in charge of* | ~을 맡은
q Please book your ticket in ___. | advance/advice/addition to/adventure | in advance = 미리. 표를 미리 예약하세요.
q Ms. Bin is in ___ of the project. | charge/change/chance/choice | in charge of. 빈 씨가 그 프로젝트를 맡고 있다.
q On ___ of the company, thank you for coming. | behalf/half/belief/benefit | on behalf of. 회사를 대표해 감사드립니다.
q The elevator is out of ___. | order/other/offer/office | out of order = 고장 난. 엘리베이터가 고장 났다.
@ v9 | 늘 붙어 다니는 짝 | V9
p 우리말로 옮기면 이상해 보여도 영어에서는 정해진 짝이에요.
e *make* a decision | 결정하다
e *take* effect | 효력이 생기다
e *give* a presentation | 발표하다
q The new rules will ___ effect on June 1. | take/make/do/get to | take effect. 새 규칙은 6월 1일부터 시행된다.
q We must ___ a decision today. | make/do/give/go | make a decision. 오늘 결정해야 한다.
q Mr. Lim will ___ a presentation at noon. | give/do up/go/take to | give a presentation. 임 씨가 정오에 발표한다.
q Please ___ attention to the safety rules. | pay/make/do/buy | pay attention to. 안전 규칙에 주의하세요.
@ v10 | 뜻이 비슷한 동사 | V10
p 뜻은 비슷해도 쓰임이 달라요. say(말을), tell(사람에게), borrow(빌리다)/lend(빌려주다), rise(오르다)/raise(올리다), lie(놓여 있다)/lay(놓다), inform(사람에게)/announce(내용을).
e Prices *rise*. / They *raise* prices. | 가격이 오르다 / 올리다
e *tell me* / *say to me* | 나에게 말하다
q The store will ___ its prices next week. | raise/rise/arise/rose | 뒤에 목적어 → raise. 가게는 다음 주 가격을 올린다.
q Can I ___ your pen for a minute? | borrow/lend/rent out/loan | 내가 빌림 → borrow. 펜 좀 빌릴 수 있을까요?
q Please ___ me your address. | tell/say/speak/talk | tell + 사람. 주소를 알려 주세요.
q The sun ___ in the east. | rises/raises/raise/arouses | 목적어 없음 → rises. 해는 동쪽에서 뜬다.
@ v11 | 뜻이 비슷한 명사 | V11
p price는 물건 값, cost는 드는 비용, fee는 서비스 수수료, fare는 교통 요금, fine은 벌금이에요. customer는 가게 손님, client는 전문 서비스의 의뢰인, guest는 호텔이나 초대 손님이에요.
e a taxi *fare* / a parking *fine* | 택시 요금 / 주차 벌금
q The bus ___ is 1,500 won. | fare/fine/salary/price tag | 교통 요금 → fare. 버스 요금은 1,500원이다.
q He paid a ___ for parking here. | fine/fare/wage/income | 벌금 → fine. 여기 주차해서 벌금을 냈다.
q The lawyer met her ___ at the office. | client/passenger/audience/viewer | 전문 서비스의 의뢰인 → client. 변호사가 의뢰인을 만났다.
q There is a $10 entrance ___ for the museum. | fee/fare/fine/wage | 입장료 → fee. 박물관 입장료는 10달러다.
@ v12 | 뜻이 비슷한 형용사와 부사 | V12
p 닮은 뜻 중 짝에 맞는 것을 고르세요. high price(높은 가격)/expensive car(비싼 차), recently(최근에, 과거나 완료)/soon(곧, 미래), currently(지금)/presently(곧, 지금), later(나중에)/late(늦게).
e *high* prices (expensive prices X) | 높은 가격
e *recently* opened / will *soon* open | 최근에 열었다 / 곧 연다
q The store ___ opened a second branch. | recently/soon/later on/shortly after | 과거형과 함께 → recently. 가게는 최근 2호점을 열었다.
q The new bridge will ___ be finished. | soon/recently/lately/ago | 미래와 함께 → soon. 새 다리가 곧 완성된다.
q Food prices are very ___ this year. | high/expensive/tall/costly | price는 high나 low로 말해요. 올해 식품 가격이 아주 높다.
q The hotel is ___ closed for repairs, but it will open in May. | currently/recently opened/soon after/formerly | 지금 → currently. 호텔은 지금 수리로 닫혀 있다.
`;
