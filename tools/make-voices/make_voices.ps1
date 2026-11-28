# PrintNest 答案之书 — make the recorded voices with Azure Speech.
# Makes audio\zh\001.mp3 … audio\zh\100.mp3 (晓晓 Xiaoxiao) and audio\en\001.mp3 … (Aria Dragon HD).
# Your key is only used on this computer and is not saved anywhere.
# Re-run any time: files that already exist are skipped (delete a file to remake it).
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$VOICE_ZH = 'zh-CN-XiaoxiaoNeural'
$VOICE_EN = 'en-US-Aria:DragonHDLatestNeural'
$FORMAT   = 'audio-24khz-48kbitrate-mono-mp3'

$ANSWERS = @(
  @('001', '是的，放心去吧。', 'Yes. Go ahead.'),
  @('002', '答案是肯定的。', 'The answer is yes.'),
  @('003', '这一次，相信你的直觉。', 'This time, trust your gut.'),
  @('004', '门已经开了，走进去。', 'The door is already open. Walk in.'),
  @('005', '会成的。', 'It will work out.'),
  @('006', '值得一试。', 'Worth a try.'),
  @('007', '你早就知道答案了。', 'You already know the answer.'),
  @('008', '勇敢一点，结果会让你惊喜。', 'Be brave. The result will surprise you.'),
  @('009', '现在就是最好的时机。', 'Now is the right time.'),
  @('010', '好运站在你这边。', 'Luck is on your side.'),
  @('011', '点头吧。', 'Nod and say yes.'),
  @('012', '去做，别回头看。', 'Do it, and don''t look back.'),
  @('013', '会比你想的更顺利。', 'It will go smoother than you think.'),
  @('014', '这是个好主意。', 'This is a good idea.'),
  @('015', '你配得上这个。', 'You deserve this.'),
  @('016', '星星都亮了，去吧。', 'The stars are all lit. Go.'),
  @('017', '一句话：可以。', 'In one word: yes.'),
  @('018', '笑着出发。', 'Set off with a smile.'),
  @('019', '机会只敲一次门。', 'Chances knock only once.'),
  @('020', '大胆说出来。', 'Say it out loud.'),
  @('021', '不是现在。', 'Not now.'),
  @('022', '放下吧。', 'Let it go.'),
  @('023', '这条路有点绕，换一条。', 'This road winds too much. Take another.'),
  @('024', '别勉强自己。', 'Don''t force it.'),
  @('025', '答案是否定的，但没关系。', 'The answer is no, and that''s okay.'),
  @('026', '先停一停。', 'Pause for now.'),
  @('027', '不值得你花心思。', 'Not worth your worry.'),
  @('028', '你可以拒绝。', 'You are allowed to say no.'),
  @('029', '还有更好的在后面。', 'Something better is coming after this.'),
  @('030', '别把钥匙交给别人。', 'Don''t hand your keys to someone else.'),
  @('031', '这次就算了吧。', 'Skip this one.'),
  @('032', '心里不安，就是答案。', 'If it feels uneasy, that is your answer.'),
  @('033', '省下这份力气。', 'Save your energy.'),
  @('034', '不要为了别人而点头。', 'Don''t say yes just to please others.'),
  @('035', '把这个念头先收进抽屉。', 'Put this idea in a drawer for now.'),
  @('036', '再等一等。', 'Wait a little longer.'),
  @('037', '时机还没到。', 'The timing isn''t right yet.'),
  @('038', '睡一觉再决定。', 'Sleep on it.'),
  @('039', '答案在路上，别急。', 'The answer is on its way. Be patient.'),
  @('040', '三天后再问一次。', 'Ask again in three days.'),
  @('041', '先把眼前的事做好。', 'Finish what is in front of you first.'),
  @('042', '看清楚了再出手。', 'Look clearly before you move.'),
  @('043', '问题本身需要改一改。', 'Maybe the question needs to change.'),
  @('044', '还有一件事你没看到。', 'There is one thing you haven''t seen yet.'),
  @('045', '让时间来回答。', 'Let time answer this one.'),
  @('046', '一半一半。', 'Fifty-fifty.'),
  @('047', '还不清楚，再观察。', 'Not clear yet. Keep watching.'),
  @('048', '慢慢来，比较快。', 'Slow down. It''s faster.'),
  @('049', '等雨停了再说。', 'Wait until the rain stops.'),
  @('050', '下一个满月前会有消息。', 'News will come before the next full moon.'),
  @('051', '问问你最信任的人。', 'Ask the person you trust most.'),
  @('052', '写下来，答案会自己出现。', 'Write it down. The answer will show itself.'),
  @('053', '先迈出一小步。', 'Take one small step first.'),
  @('054', '换个角度看看。', 'Look at it from another side.'),
  @('055', '把它说给朋友听。', 'Tell a friend about it.'),
  @('056', '先照顾好自己。', 'Take care of yourself first.'),
  @('057', '做一个计划，再开始。', 'Make a plan, then begin.'),
  @('058', '听听你心跳的声音。', 'Listen to your heartbeat.'),
  @('059', '做那个让你明天不后悔的选择。', 'Pick the choice you won''t regret tomorrow.'),
  @('060', '把最难的部分先做完。', 'Do the hardest part first.'),
  @('061', '少想一点，多做一点。', 'Think less, do more.'),
  @('062', '给自己一个期限。', 'Give yourself a deadline.'),
  @('063', '跟着你的好奇心走。', 'Follow your curiosity.'),
  @('064', '先存好钱。', 'Save some money first.'),
  @('065', '道个歉，事情就会转弯。', 'Say sorry, and things will turn around.'),
  @('066', '主动一点。', 'Make the first move.'),
  @('067', '去问清楚，不要猜。', 'Go and ask. Don''t guess.'),
  @('068', '简单的那个选项。', 'Choose the simpler option.'),
  @('069', '选让你笑的那个。', 'Choose the one that makes you smile.'),
  @('070', '保持安静，好好观察。', 'Stay quiet and observe.'),
  @('071', '你比你以为的更强。', 'You are stronger than you think.'),
  @('072', '别怕犯错。', 'Don''t be afraid of mistakes.'),
  @('073', '有人在偷偷支持你。', 'Someone is quietly cheering for you.'),
  @('074', '你不是一个人。', 'You are not alone.'),
  @('075', '今天的你已经很好了。', 'You are doing well today.'),
  @('076', '放轻松，世界没那么严肃。', 'Relax. The world is not that serious.'),
  @('077', '温柔一点，对别人也对自己。', 'Be gentle, with others and with yourself.'),
  @('078', '努力不会白费。', 'Hard work is never wasted.'),
  @('079', '跌倒了也是一种前进。', 'Falling down is still moving forward.'),
  @('080', '你的心会告诉你。', 'Your heart will tell you.'),
  @('081', '坏事会过去，好事会留下。', 'Bad days pass. Good things stay.'),
  @('082', '这不是结局，只是转角。', 'This is not the end, just a corner.'),
  @('083', '相信过程。', 'Trust the process.'),
  @('084', '做你自己就好。', 'Just be yourself.'),
  @('085', '笑一笑，答案就变好了。', 'Smile, and the answer gets better.'),
  @('086', '先去吃饭，吃饱了再想。', 'Eat first. Decide when you''re full.'),
  @('087', '来一杯奶茶再说。', 'Have a milk tea, then we''ll talk.'),
  @('088', '问你家的猫。', 'Ask your cat.'),
  @('089', '这个问题，连月亮都在偷笑。', 'Even the moon is giggling at this one.'),
  @('090', '答案藏在你的口袋里。', 'The answer is hiding in your pocket.'),
  @('091', '抛个硬币，你会知道你希望是哪一面。', 'Flip a coin. You''ll find out which side you were hoping for.'),
  @('092', '宇宙说：嗯……', 'The universe says: hmm...'),
  @('093', '先喝水，再做决定。', 'Drink some water. Then decide.'),
  @('094', '明天的你会感谢今天的决定。', 'Tomorrow''s you will thank you for this.'),
  @('095', '这本书也想知道。', 'This book wants to know too.'),
  @('096', '去散个步，答案在路上等你。', 'Go for a walk. The answer is waiting on the way.'),
  @('097', '不要在饿的时候做决定。', 'Never decide when you''re hungry.'),
  @('098', '听完下一首歌再说。', 'Decide after the next song.'),
  @('099', '答案是：再碰我一次。', 'The answer is: tap me again tomorrow.'),
  @('100', '好事多磨。', 'Good things take time.')
)

Write-Host ''
Write-Host 'PrintNest Book of Answers - voice maker' -ForegroundColor Yellow
$key = Read-Host 'Paste your Azure Speech KEY'
$region = (Read-Host 'Type your Azure Speech REGION (e.g. eastus, southeastasia)').Trim().ToLower()
$out = Join-Path $PSScriptRoot 'audio'
New-Item -ItemType Directory -Force -Path (Join-Path $out 'zh'), (Join-Path $out 'en') | Out-Null
$uri = "https://$region.tts.speech.microsoft.com/cognitiveservices/v1"
$headers = @{ 'Ocp-Apim-Subscription-Key' = $key.Trim(); 'X-Microsoft-OutputFormat' = $FORMAT; 'User-Agent' = 'printnest-voices' }

function Speak($voice, $lang, $text, $file) {
  if (Test-Path $file) { return 'skip' }
  $ssml = "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='$lang'><voice name='$voice'>$text</voice></speak>"
  for ($try = 1; $try -le 4; $try++) {
    try {
      Invoke-WebRequest -Uri $uri -Method Post -Headers $headers -ContentType 'application/ssml+xml; charset=utf-8' -Body ([Text.Encoding]::UTF8.GetBytes($ssml)) -OutFile $file -UseBasicParsing | Out-Null
      return 'ok'
    } catch {
      if (Test-Path $file) { Remove-Item $file }
      $code = 0; try { $code = [int]$_.Exception.Response.StatusCode } catch {}
      if ($code -eq 401) { throw 'Key or region is wrong (401). Check them in the Azure portal: your Speech resource > Keys and Endpoint.' }
      if ($code -eq 400 -and $voice -like '*Dragon*') { throw 'Aria Dragon HD is not available in this region or on the Free (F0) tier. Make the Speech resource in East US on Standard (S0) - it costs only a few cents for all answers.' }
      Write-Host "  retry $try ($code) ..."; Start-Sleep -Seconds (2 * $try)
    }
  }
  throw "Failed: $file"
}

$n = 0
foreach ($a in $ANSWERS) {
  $num = $a[0]; $n++
  $r1 = Speak $VOICE_ZH 'zh-CN' $a[1] (Join-Path $out "zh\$num.mp3")
  $r2 = Speak $VOICE_EN 'en-US' $a[2] (Join-Path $out "en\$num.mp3")
  Write-Host ("[{0}/{1}] {2}  zh:{3}  en:{4}" -f $n, $ANSWERS.Count, $num, $r1, $r2)
  Start-Sleep -Milliseconds 150
}
Write-Host ''
Write-Host ('Done! ' + (Get-ChildItem $out -Recurse -Filter *.mp3).Count + ' files in ' + $out) -ForegroundColor Green
Write-Host 'Next: upload the audio folder (see README) or tell Claude where it is.'
