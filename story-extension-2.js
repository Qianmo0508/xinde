/* ================================================================
   story-extension-2.js  v2.0
   剧情扩展·第二部（承 v1.0 全部内容 + 衔接 s12 后完整剧情）

   v2.0 新增（相对 v1.0）：
   1. s12 选项 ①/② 补全后续：
      · ① 玩家进临爽私聊发现凌晨记录消失 → 退出后触发陈默心声
      · ② 播放完对话 → 陈默心声
      · 两条分支都接弹"许双荞：这一切都太蹊跷了……"
   2. s13 seesee 加群 + 王晓歌纸条（含两个选项 + 纸条打字机）
   3. s14 苏青镜子上红字 + 备忘录线索"6号楼402"
   4. s15 周学姐私聊 + 选项
   5. s16 许双荞私聊 + "出门"按钮 + 东苑过场
   6. s17 互助群修电闸（含 3 个选项 + seesee 出现 + 地下室）
   7. s18 地下室黑板 + 黑屏红字"存档点" + 限时离开（10s）
   8. s19 回北苑 + 公告 V11 + 公告后群聊

   保留 v1.0 全部内容：huzhu / 红包 / 公告 V9 / s11 / 凌晨 / 违规 / s12 群消息
   加载顺序：... → story-extension-2.js → story-fix.js
   ================================================================ */
(function () {
  'use strict';

  function ready(fn) {
    var ok =
      typeof PAGES !== 'undefined' &&
      typeof Router !== 'undefined' &&
      typeof CursorGuide !== 'undefined' &&
      typeof NotifService !== 'undefined' &&
      typeof state !== 'undefined' &&
      typeof flag === 'function' &&
      typeof save === 'function' &&
      typeof render === 'function' &&
      typeof esc === 'function' &&
      typeof navBar === 'function' &&
      typeof Toast !== 'undefined' &&
      typeof ConfirmBox !== 'undefined' &&
      typeof sysNow === 'function' &&
      typeof fmtFull === 'function' &&
      typeof uid === 'function' &&
      typeof sleep === 'function' &&
      typeof CHOICES !== 'undefined' &&
      typeof Typewriter !== 'undefined' &&
      typeof refreshChat === 'function' &&
      typeof addTrust === 'function' &&
      typeof trustNote === 'function' &&
      typeof storyTime === 'function';
    if (ok) fn();
    else setTimeout(function () { ready(fn); }, 100);
  }

  ready(function () {

    /* ============================================================
       0. 样式（原有 + 新增）
       ============================================================ */
    var st = document.createElement('style');
    st.textContent =
      /* --- 原有 --- */
      '.redpacket-card{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:12px;background:linear-gradient(135deg,#fa9d3b,#f5732b);color:#fff;box-shadow:0 2px 10px rgba(245,115,43,.3);max-width:280px;cursor:pointer;margin-top:2px}' +
      '.redpacket-card.opened{background:linear-gradient(135deg,#b8b8b8,#909090);cursor:default;opacity:.85}' +
      '.redpacket-card .rp-icon{font-size:28px;flex:0 0 auto}' +
      '.redpacket-card .rp-info{flex:1 1 auto;min-width:0}' +
      '.redpacket-card .rp-title{font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.redpacket-card .rp-desc{font-size:11px;opacity:.85;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.redpacket-card .rp-btn{font-size:12px;background:rgba(255,255,255,.24);padding:6px 12px;border-radius:20px;font-weight:600;white-space:nowrap}' +
      '.choice-bar.timed{border:2px solid var(--c-danger);background:rgba(229,72,77,.06)}' +
      '.timed-countdown{display:flex;align-items:center;justify-content:center;font-size:13px;color:var(--c-danger);font-weight:700;padding:6px 0 8px;letter-spacing:.1em;font-variant-numeric:tabular-nums}' +
      '.sleep-btn-top{position:absolute;top:calc(var(--sb-h) + env(safe-area-inset-top) + 6px);left:50%;transform:translateX(-50%);padding:10px 28px;border-radius:24px;background:var(--c-accent);color:#fff;border:none;font-size:15px;font-weight:700;cursor:pointer;z-index:350;box-shadow:0 4px 16px rgba(47,107,255,.4);animation:sleepBtnPulse 1.8s ease-in-out infinite}' +
      '@keyframes sleepBtnPulse{0%,100%{box-shadow:0 4px 16px rgba(47,107,255,.4)}50%{box-shadow:0 4px 24px rgba(47,107,255,.75)}}' +
      '.screen-fade{position:absolute;inset:0;background:#000;z-index:9998;pointer-events:auto;opacity:0;transition:opacity 800ms ease}' +
      '.screen-fade.dark{opacity:1}' +
      '.memo-step-text{font-size:15px;line-height:1.9;overflow-wrap:anywhere;white-space:pre-wrap;margin-bottom:14px}' +
      '.memo-step-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 24px;border-radius:12px;background:var(--c-accent);color:#fff;border:none;font-size:14px;font-weight:600;cursor:pointer;margin:10px 0}' +
      '.notice-v2-doc{margin:var(--sp-3);padding:var(--sp-5) var(--sp-4);background:var(--c-card);border-radius:var(--r-l);box-shadow:var(--sh-1);min-width:0}' +
      '.notice-v2-doc h2{font-size:17px;text-align:center;margin:0 0 var(--sp-3);line-height:1.5;overflow-wrap:anywhere}' +
      '.notice-v2-doc .nv2-meta{font-size:var(--fs-xs);color:var(--c-text-2);text-align:center;line-height:1.9;padding-bottom:var(--sp-3);border-bottom:1px dashed var(--c-line);margin-bottom:var(--sp-4);overflow-wrap:anywhere}' +
      '.notice-v2-doc .nv2-sec{font-size:14.5px;line-height:1.85;margin-bottom:var(--sp-3);overflow-wrap:anywhere}' +
      '.notice-v2-doc .nv2-sec.red{color:var(--c-danger);font-weight:600}' +
      '.notice-v2-doc .nv2-sign{text-align:right;font-size:var(--fs-s);color:var(--c-text-2);line-height:1.9;margin-top:var(--sp-5);padding-top:var(--sp-3);border-top:1px dashed var(--c-line)}' +
      '@keyframes wxg-blink2{0%,100%{opacity:1}50%{opacity:.2}}' +
      /* --- 新增：黑底白字过场 / 陈默心声 --- */
      '.blackout-text-overlay{position:absolute;inset:0;background:#000;z-index:9997;display:flex;align-items:center;justify-content:center;padding:40px 24px;pointer-events:auto;opacity:0;transition:opacity 400ms ease}' +
      '.blackout-text-overlay.show{opacity:1}' +
      '.blackout-text-inner{color:#e9e9ea;font-size:15.5px;line-height:2.1;max-width:480px;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere;min-width:0;max-height:80vh;overflow-y:auto;scrollbar-width:none}' +
      '.blackout-text-inner::-webkit-scrollbar{display:none}' +
      '.blackout-text-hint{position:absolute;bottom:32px;left:0;right:0;text-align:center;font-size:12px;color:rgba(255,255,255,.4);animation:breathe 2.2s ease-in-out infinite}' +
      '@keyframes breathe{0%,100%{opacity:.35}50%{opacity:.8}}' +
      /* --- 新增：出门按钮 --- */
      '.go-out-btn{position:absolute;bottom:76px;left:50%;transform:translateX(-50%);padding:12px 40px;border-radius:26px;background:var(--c-accent);color:#fff;border:none;font-size:16px;font-weight:700;cursor:pointer;z-index:350;box-shadow:0 6px 20px rgba(47,107,255,.5);animation:sleepBtnPulse 1.8s ease-in-out infinite}' +
      /* --- 新增：纸条展示 --- */
      '.paper-overlay{position:absolute;inset:0;background:rgba(0,0,0,.72);z-index:9997;display:flex;align-items:center;justify-content:center;padding:32px 20px;pointer-events:auto;opacity:0;transition:opacity 400ms ease}' +
      '.paper-overlay.show{opacity:1}' +
      '.paper-card{background:#f4ecd8;color:#2a2620;padding:28px 24px;border-radius:6px;max-width:340px;width:100%;box-shadow:0 8px 40px rgba(0,0,0,.6);font-family:"PingFang SC","Microsoft YaHei",sans-serif;line-height:2;font-size:15px;position:relative;transform:rotate(-1.2deg);min-height:260px}' +
      '.paper-card::before{content:"";position:absolute;top:0;left:0;right:0;height:6px;background:repeating-linear-gradient(90deg,rgba(0,0,0,.05) 0 8px,transparent 8px 16px)}' +
      '.paper-card .p-line{white-space:pre-wrap;overflow-wrap:anywhere;margin-bottom:4px}' +
      '.paper-card .p-torn{color:#8b7d68;font-style:italic;font-size:13px;padding-left:8px}' +
      '.paper-card .p-sign{text-align:right;margin-top:18px;font-weight:600}' +
      /* --- 新增：离线灰字 --- */
      '.msg-sys.offline{color:#b0b0b0;font-style:italic;opacity:.7}' +
      /* --- 新增：地下室红字闪烁 --- */
      '@keyframes savepoint-blink{0%,100%{opacity:1}45%{opacity:.15}55%{opacity:.15}}' +
      '.savepoint-text{color:#ff2020;font-size:38px;font-weight:700;letter-spacing:6px;text-align:center;text-shadow:0 0 24px rgba(255,32,32,.8);animation:savepoint-blink .35s 3}';
    document.head.appendChild(st);

    /* ============================================================
       1. 状态兜底 + 确保 zx / xuesq 会话
       ============================================================ */
    function extEnsure() {
      if (!state.flags) state.flags = {};
      if (!state.db) state.db = {};
      if (!state.db.memos) state.db.memos = [];
      if (!state.db.chats) state.db.chats = {};
      if (!Array.isArray(state.db.friendRequests)) state.db.friendRequests = [];
      /* 周学姐私聊 */
      if (!state.db.chats.zx) {
        state.db.chats.zx = {
          id: 'zx', type: 'private', name: '周学姐-北苑6号楼', avatar: '🎓',
          canSend: false, warn: '寒潮期间禁止与校外人员通讯', messages: []
        };
        save();
      }
      /* 许双荞私聊 */
      if (!state.db.chats.xuesq) {
        state.db.chats.xuesq = {
          id: 'xuesq', type: 'private', name: '许双荞-北苑312', avatar: '🍃',
          canSend: false, warn: '寒潮期间禁止与校外人员通讯', messages: []
        };
        save();
      }
    }
    extEnsure();

    var _lock = (window.StoryExtension && window.StoryExtension._playingLock) || {};

    /* ============================================================
       2. 工具
       ============================================================ */
    async function ensureMsgP(cid, msg, baseDelay) {
      if (window.StorySpeed && typeof window.StorySpeed.ensureMsgP === 'function') {
        return window.StorySpeed.ensureMsgP(cid, msg, baseDelay);
      }
      var chat = state.db.chats[cid];
      if (!chat) return;
      if (!Array.isArray(chat.messages)) chat.messages = [];
      var exists = chat.messages.some(function (m) {
        if (msg.type === 'system') return m.type === 'system' && m.text === msg.text;
        if (msg.type === 'card') return m.type === 'card' && m.title === msg.title && m.desc === msg.desc;
        return m.from === msg.from && m.text === msg.text;
      });
      if (exists) return;
      if (baseDelay) await sleep(baseDelay);
      chat.messages.push(Object.assign({ id: uid('m'), time: storyTime() }, msg));
      save();
      refreshChat(cid);
    }
    function _dl(base) {
      if (window.StorySpeed && typeof window.StorySpeed.adjust === 'function') {
        return window.StorySpeed.adjust(base);
      }
      return Math.round(base * 1.3);
    }
    function setSysTimeSafe(dateStr) {
      var d = new Date(dateStr);
      if (isNaN(d.getTime())) return;
      state.clockBase = d.getTime();
      state.clockStartReal = Date.now();
      save();
      try { if (typeof renderStatusBar === 'function') renderStatusBar(); } catch (e) {}
    }

    /* 黑底白字过场 / 陈默心声（通用打字机覆盖） */
    async function playBlackoutText(text, opts, onComplete) {
      if (typeof opts === 'function') { onComplete = opts; opts = {}; }
      opts = opts || {};
      var speed = opts.speed || 45;
      var hold = opts.hold != null ? opts.hold : 1600;
      var layers = document.getElementById('layers');
      if (!layers) { if (onComplete) onComplete(); return; }
      var ov = document.createElement('div');
      ov.className = 'blackout-text-overlay';
      var inner = document.createElement('div');
      inner.className = 'blackout-text-inner';
      ov.appendChild(inner);
      var hint = document.createElement('div');
      hint.className = 'blackout-text-hint';
      hint.textContent = opts.clickToContinue ? '点击继续' : '';
      if (opts.clickToContinue) ov.appendChild(hint);
      layers.appendChild(ov);
      await sleep(30);
      ov.classList.add('show');
      await Typewriter.run(inner, text, { speed: speed });

      var done = function () {
        ov.classList.remove('show');
        setTimeout(function () {
          try { ov.remove(); } catch (e) {}
          if (onComplete) onComplete();
        }, 420);
      };

      if (opts.clickToContinue) {
        var clicked = false;
        var handler = function (e) {
          if (clicked) return;
          clicked = true;
          ov.removeEventListener('click', handler);
          done();
        };
        ov.addEventListener('click', handler);
        ov.style.cursor = 'pointer';
      } else {
        await sleep(hold);
        done();
      }
    }

    /* 在指定会话追加消息并弹通知 */
    function pushAndNotify(cid, from, text, notifTitle, notifDetail) {
      var chat = state.db.chats[cid];
      if (!chat) return;
      if (!Array.isArray(chat.messages)) chat.messages = [];
      if (!chat.messages.some(function (m) { return m.from === from && m.text === text; })) {
        chat.messages.push({ id: uid('m'), from: from, text: text, time: storyTime() });
        save();
      }
      if (notifTitle) {
        NotifService.push({
          id: 'n_' + cid + '_' + Date.now(),
          title: notifTitle,
          detail: notifDetail || (from + '：' + text),
          target: { page: 'chat', params: { id: cid } }
        });
      }
    }

    function addMemoClue(id, title, content) {
      if (state.db.memos.some(function (m) { return m.id === id || m.title === title; })) return false;
      state.db.memos.push({
        id: id,
        title: title,
        type: 'auto',
        time: fmtFull(sysNow()),
        content: content
      });
      save();
      return true;
    }

    /* ============================================================
       3. huzhu_1.a —— 保留原样
       ============================================================ */
    CHOICES.huzhu_1 = {
      async a() {
        if (_lock['huzhu']) return;
        _lock['huzhu'] = true;
        try {
          var cid = 'huzhu';
          state.choice = null;
          flag('huzhu_stage', 5);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '……看来我真该改个名了' }, 800);
          await ensureMsgP(cid, { from: 'me', text: '我是她室友陈默，也是412的，说来话长我就长话短说了' }, 900);
          await ensureMsgP(cid, { from: 'me', text: '我借用了她的手机，就这样' }, 800);
          await ensureMsgP(cid, { from: '钱逸时', text: '啊、啊噢哦哦哦……' }, 1500);
          await ensureMsgP(cid, { from: '钱逸时', text: '骚瑞骚瑞，那你也是女寝的吧，同学你好' }, 1500);
          await ensureMsgP(cid, { from: '钱逸时', text: '只可惜论坛里那位会修东西的荞麦面老师还没进……' }, 1500);
          await sleep(_dl(600));
          state.choice = { chatId: cid, nodeId: 'huzhu_2', options: [
            { k: 'a', label: '①我好像知道她是谁' },
            { k: 'b', label: '②要不去论坛问问' }
          ]};
          save();
          refreshChat(cid);
        } finally { _lock['huzhu'] = false; }
      }
    };

    /* ============================================================
       4. huzhu_2 —— 保留原样
       ============================================================ */
    CHOICES.huzhu_2 = {
      async a() {
        if (_lock['huzhu']) return;
        _lock['huzhu'] = true;
        try {
          var cid = 'huzhu';
          state.choice = null;
          flag('huzhu_2_key', 'a');
          flag('huzhu_stage', 6);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '这个名字，我好像知道她是谁了' }, 800);
          await ensureMsgP(cid, { from: '周未', text: '我好像，也知道她是谁了' }, 1500);
          await ensureMsgP(cid, { from: '钱逸时', text: '？？' }, 1200);
          await ensureMsgP(cid, { from: '钱逸时', text: '哎你两别当谜语人！' }, 1500);
          await ensureMsgP(cid, { from: 'me', text: '是312的许双荞吧，她在我们群呢' }, 800);
          await ensureMsgP(cid, { from: '周未', text: '听说好多人念错她名字，说是不认识，结果一提荞麦面，嚯全都会读了…' }, 1700);
          await ensureMsgP(cid, { from: 'me', text: '原来这个网名是这么来的' }, 800);
          await ensureMsgP(cid, { from: '钱逸时', text: '嗨，太棒了我们终于知道她的网名来源了这对我们楼的停电大有帮助' }, 1700);
          await ensureMsgP(cid, { from: '周未', text: '看得出你怨气比鬼都重了' }, 1500);
          await ensureMsgP(cid, { from: 'me', text: '但我们有荞麦面老师的联系方式' }, 800);
          if (!state.db.chats.huzhu.messages.some(function (m) { return m.type === 'system' && m.text === '“许双荞”被拉入群聊'; })) {
            state.db.chats.huzhu.messages.push({
              id: uid('m'), type: 'system', text: '“许双荞”被拉入群聊', time: storyTime()
            });
            save();
            refreshChat(cid);
          }
          await sleep(_dl(600));
          await ensureMsgP(cid, { from: '许双荞', text: '嗯？' }, 1400);
          await ensureMsgP(cid, { from: '钱逸时', text: '诶呦' }, 1200);
          await ensureMsgP(cid, { from: '钱逸时', text: '我都忘了这一茬了' }, 1500);
          await ensureMsgP(cid, { from: '钱逸时', text: '谢谢小陈同学送来的修理工一位🫶' }, 1500);
          addTrust(['钱逸时'], 5);
          await ensureMsgP(cid, { type: 'system', text: trustNote(['钱逸时'], 5) }, 800);
          await ensureMsgP(cid, { from: '周未', text: '？怎么不谢我' }, 1500);
          await continueAfterWxg();
        } finally { _lock['huzhu'] = false; }
      },
      async b() {
        if (_lock['huzhu']) return;
        _lock['huzhu'] = true;
        try {
          var cid = 'huzhu';
          state.choice = null;
          flag('huzhu_2_key', 'b');
          flag('huzhu_stage', 6);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '我也不知道是谁，要不要上论坛问问？' }, 800);
          await ensureMsgP(cid, { from: '钱逸时', text: '昂，嗨呀反正明天才能出楼呢，什么时候进群无所吊谓～' }, 1700);
          await ensureMsgP(cid, { from: '周未', text: '我拉她吧，这ID很耳熟' }, 1500);
          await ensureMsgP(cid, { from: '周未', text: '不过陈默，许双荞貌似就住你们楼上吧' }, 1700);
          await ensureMsgP(cid, { from: 'me', text: '原来是她啊！' }, 800);
          await ensureMsgP(cid, { from: '钱逸时', text: 'eng？这不合理啊兄弟，周末你怎么谁都认识啊' }, 1700);
          await ensureMsgP(cid, { from: 'me', text: '忘说了，我俩同班' }, 800);
          if (!state.db.chats.huzhu.messages.some(function (m) { return m.type === 'system' && m.text === '“许双荞”被拉入群聊'; })) {
            state.db.chats.huzhu.messages.push({
              id: uid('m'), type: 'system', text: '“许双荞”被拉入群聊', time: storyTime()
            });
            save();
            refreshChat(cid);
          }
          await sleep(_dl(600));
          await ensureMsgP(cid, { from: '周未', text: '拉了，还有我叫周未…' }, 1500);
          await ensureMsgP(cid, { from: '钱逸时', text: '如厕后记得洗手，周末同学' }, 1500);
          await ensureMsgP(cid, { from: '周未', text: '？' }, 1200);
          await ensureMsgP(cid, { from: 'me', text: '？' }, 1000);
          addTrust(['周未'], 5);
          await ensureMsgP(cid, { type: 'system', text: trustNote(['周未'], 5) }, 800);
          await continueAfterWxg();
        } finally { _lock['huzhu'] = false; }
      }
    };

    /* ============================================================
       5. continueAfterWxg —— 保留原样
       ============================================================ */
    async function continueAfterWxg() {
      if (_lock['huzhu_after_wxg']) return;
      _lock['huzhu_after_wxg'] = true;
      try {
        var cid = 'huzhu';
        await ensureMsgP(cid, { from: '许双荞', text: '别吵' }, 1400);
        await ensureMsgP(cid, { from: '许双荞', text: '@钱逸时 肇事逃逸是你啊？' }, 1500);
        await ensureMsgP(cid, { from: '钱逸时', text: '认识哥？:3' }, 1400);
        await ensureMsgP(cid, { from: '苏青', text: '谁不认识你了大富二代^^' }, 1500);
        await ensureMsgP(cid, { from: '钱逸时', text: '卧槽姐你啥时候进来的' }, 1500);
        await ensureMsgP(cid, { from: 'me', text: '苏姐？' }, 1200);
        await ensureMsgP(cid, { from: '苏青', text: '你刚一在论坛发邀请就进喽～多亏周周喊我' }, 1700);
        await ensureMsgP(cid, { from: '许双荞', text: '不说有的没的了，明早门禁开放了我就去你们3号楼修电闸' }, 1800);
        await ensureMsgP(cid, { from: '钱逸时', text: '❤️' }, 1200);
        await ensureMsgP(cid, { from: '许双荞', text: '但前段时间不是说最好结伴而行么，有北苑的愿意陪我去吗' }, 1800);
        await ensureMsgP(cid, { from: '周未', text: '我并非北苑的' }, 1400);
        await ensureMsgP(cid, { from: '许双荞', text: '似乎零人问你' }, 1400);
        await ensureMsgP(cid, { from: '苏青', text: '别看我，姐姐我这两天宅在宿舍都没怎么打扮，是不可能去男生楼的哦' }, 1800);
        await ensureMsgP(cid, { from: '苏青', text: '去问问小陈默？' }, 1400);
        await sleep(_dl(600));
        flag('huzhu_stage', 7);
        save();
        state.choice = { chatId: cid, nodeId: 'huzhu_3', options: [
          { k: 'a', label: '①好啊，我和你去' },
          { k: 'b', label: '②noway，不想出门' }
        ]};
        save();
        refreshChat(cid);
      } finally { _lock['huzhu_after_wxg'] = false; }
    }

    /* ============================================================
       6. huzhu_3 —— 保留原样
       ============================================================ */
    CHOICES.huzhu_3 = {
      async a() {
        if (_lock['huzhu']) return;
        _lock['huzhu'] = true;
        try {
          var cid = 'huzhu';
          state.choice = null;
          flag('huzhu_3_key', 'a');
          flag('huzhu_stage', 8);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '好啊，明天我跟你一块去东苑' }, 800);
          await ensureMsgP(cid, { from: 'me', text: '到时我去楼下找你吧' }, 900);
          await ensureMsgP(cid, { from: '许双荞', text: 'OK谢谢你，那就这么定了！' }, 1500);
          await ensureMsgP(cid, { from: '钱逸时', text: '面基吗有点意思～' }, 1500);
          await ensureMsgP(cid, { from: '钱逸时', text: '噢对，@周未 哥们儿你到时候来我寝吧！' }, 1700);
          await ensureMsgP(cid, { from: '苏青', text: '让我猜猜，你一定不是因为怕黑吧^^' }, 1700);
          await ensureMsgP(cid, { from: '周未', text: '完美避开正确答案' }, 1500);
          await ensureMsgP(cid, { from: '钱逸时', text: '。' }, 1200);
          addTrust(['许双荞'], 3);
          await ensureMsgP(cid, { type: 'system', text: trustNote(['许双荞'], 3) }, 800);
          flag('huzhu_done', true);
          save();
          await sleep(_dl(800));
          triggerNoticeV9();
        } finally { _lock['huzhu'] = false; }
      },
      async b() {
        if (_lock['huzhu']) return;
        _lock['huzhu'] = true;
        try {
          var cid = 'huzhu';
          state.choice = null;
          flag('huzhu_3_key', 'b');
          flag('huzhu_stage', 8);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: 'noway' }, 800);
          await ensureMsgP(cid, { from: 'me', text: '我也不想出门，我也要学苏青姐在宿舍躺着' }, 900);
          await ensureMsgP(cid, { from: '许双荞', text: '那也行' }, 1400);
          await ensureMsgP(cid, { from: '钱逸时', text: '卧槽别啊，人多力量大，来嘛🫶' }, 1600);
          await ensureMsgP(cid, { from: '周未', text: '你是不就是想见一面而已。。' }, 1500);
          await ensureMsgP(cid, { from: '钱逸时', text: '哎不重要，那为了小荞老师的人身安全着想也最好一块来嘛' }, 1800);
          await ensureMsgP(cid, { from: '周未', text: '小乔是什么鬼？？' }, 1500);
          await ensureMsgP(cid, { from: '许双荞', text: '。小荞又是什么鬼' }, 1500);
          await ensureMsgP(cid, { from: 'me', text: '哇默契' }, 800);
          await ensureMsgP(cid, { from: 'me', text: '唉，那就，勉为其难地过去吧' }, 900);
          await ensureMsgP(cid, { from: 'me', text: '这群主怎么也不意思意思' }, 800);
          var rpId = 'rp_huzhu_1000';
          if (!state.db.chats.huzhu.messages.some(function (m) { return m.type === 'redpacket' && m.rpId === rpId; })) {
            state.db.chats.huzhu.messages.push({
              id: uid('m'), type: 'redpacket', from: '钱逸时',
              rpId: rpId, amount: 1000, title: '恭喜发财，大吉大利', time: storyTime()
            });
            save();
            refreshChat(cid);
          }
          await ensureMsgP(cid, { from: '钱逸时', text: 'OK一次也发不了太多' }, 1500);
          flag('huzhu_redpacket_pending', true);
          save();
          await sleep(_dl(600));
          CursorGuide.show('[data-action="open-redpacket"]', '领取红包');
        } finally { _lock['huzhu'] = false; }
      }
    };

    /* ============================================================
       7. 红包领取 —— 保留原样
       ============================================================ */
    function addRedpacketToWallet() {
      if (flag('redpacket_wallet_added_rp_huzhu_1000')) return;
      var DATA = window.GameAPI && window.GameAPI.DATA;
      if (!DATA) return;
      if (!DATA.db.misc) DATA.db.misc = {};
      if (!DATA.db.misc.wallet) DATA.db.misc.wallet = { balance: '￥0', bills: [] };
      if (!Array.isArray(DATA.db.misc.wallet.bills)) DATA.db.misc.wallet.bills = [];
      DATA.db.misc.wallet.bills.unshift({
        t: '红包（钱逸时）', a: '+￥1000.00', d: fmtFull(sysNow())
      });
      var bal = parseFloat(String(DATA.db.misc.wallet.balance || '￥0').replace('￥', '')) || 0;
      DATA.db.misc.wallet.balance = '￥' + (bal + 1000).toFixed(2);
      flag('redpacket_wallet_added_rp_huzhu_1000', true);
      save();
    }

    if (flag('redpacket_wallet_added_rp_huzhu_1000')) {
      var _D = window.GameAPI && window.GameAPI.DATA;
      if (_D && _D.db && _D.db.misc && _D.db.misc.wallet && Array.isArray(_D.db.misc.wallet.bills)) {
        if (!_D.db.misc.wallet.bills.some(function (b) { return b.t === '红包（钱逸时）' && b.a === '+￥1000.00'; })) {
          var _bal = parseFloat(String(_D.db.misc.wallet.balance || '￥0').replace('￥', '')) || 0;
          _D.db.misc.wallet.bills.unshift({ t: '红包（钱逸时）', a: '+￥1000.00', d: fmtFull(sysNow()) });
          _D.db.misc.wallet.balance = '￥' + (_bal + 1000).toFixed(2);
        }
      }
    }

    async function handleOpenRedpacket(rid) {
      if (flag('redpacket_opened_' + rid)) {
        Toast.show('已领取过此红包');
        return;
      }
      flag('redpacket_opened_' + rid, true);
      save();
      addRedpacketToWallet();
      CursorGuide.hide();
      var cid = 'huzhu';
      if (!state.db.chats[cid].messages.some(function (m) {
        return m.type === 'system' && m.text === '你领取了“钱逸时”的红包';
      })) {
        state.db.chats[cid].messages.push({
          id: uid('m'), type: 'system', text: '你领取了“钱逸时”的红包', time: storyTime()
        });
        save();
      }
      refreshChat(cid);
      if (flag('huzhu_redpacket_pending') && !_lock['huzhu_rp_cont']) {
        flag('huzhu_redpacket_pending', false);
        save();
        setTimeout(function () { continueAfterRedpacket(); }, 700);
      }
    }

    async function continueAfterRedpacket() {
      if (_lock['huzhu_rp_cont']) return;
      _lock['huzhu_rp_cont'] = true;
      try {
        var cid = 'huzhu';
        await ensureMsgP(cid, { from: '苏青', text: '草，怎么还是专属红包，我领不了' }, 1600);
        await ensureMsgP(cid, { from: '周未', text: '我是一个愤怒的普通人，@钱逸时 现在要小心了' }, 1700);
        await ensureMsgP(cid, { from: '许双荞', text: '。到底是谁修电闸' }, 1500);
        await ensureMsgP(cid, { from: '钱逸时', text: '错了错了错了，明天每个人找我领超级大红包，现在我限额了…万恶的渠中校园钱包还特么有限额' }, 1900);
        addTrust(['钱逸时'], 3);
        await ensureMsgP(cid, { type: 'system', text: trustNote(['钱逸时'], 3) }, 800);
        flag('huzhu_done', true);
        save();
        await sleep(_dl(800));
        triggerNoticeV9();
      } finally { _lock['huzhu_rp_cont'] = false; }
    }

    /* ============================================================
       8. 公告 V9 + noticeV2 —— 保留原样
       ============================================================ */
    function triggerNoticeV9() {
      if (flag('notice_v9_triggered')) return;
      flag('notice_v9_triggered', true);
      setSysTimeSafe('2025-05-08T20:00:00');
      if (!state.db.chats.xiaoqu) {
        state.db.chats.xiaoqu = { id: 'xiaoqu', type: 'ai', name: '小渠【AI】', avatar: '🤖', canSend: false, warn: '寒潮期间禁止与校外人员通讯', messages: [] };
      }
      if (!state.db.chats.xiaoqu.messages.some(function (m) {
        return m.type === 'card' && m.title === '系统公告' && (m.desc || '').indexOf('修订版') >= 0;
      })) {
        state.db.chats.xiaoqu.messages.push({
          id: uid('m'), type: 'card', title: '系统公告',
          desc: '《寒潮期间宿舍管理条例（修订版）》已发布，点击查看全文',
          time: '2025-05-08 20:00'
        });
        save();
      }
      NotifService.push({
        id: 'n_notice_v9',
        title: '《寒潮期间宿舍管理条例》已更新',
        detail: '点击查看详情',
        target: { page: 'noticeV2', params: {} }
      });
    }

    PAGES.noticeV2 = function () {
      var sections = [
        { text: '寒潮持续，现更新宿舍管理条例如下，请遵照执行。原条例同时废止。' },
        { no: '1.', text: '每日 22:30 统一熄灯，23:00 后不得串寝、喧哗，请按时归寝。' },
        { no: '2.', text: '闸机一人一卡，严禁尾随代刷。识别异常请到值班室登记，勿反复尝试。' },
        { no: '3.', text: '夜间听到敲门声，先看猫眼。门外无人时，不必开门，也不必回应。' },
        { no: '4.', text: '0:00 后请立刻就寝睡觉。请确保你的眼睛闭上，并专注于入眠。不要看时间，不要听门外。', red: true },
        { no: '6.', text: '0:00 后若室友与你说话，请勿回答；次日再确认其是否说过。' },
        { no: '7.', text: '突发停电请留在寝室等待，勿去配电间，勿用手机照向楼道。' },
        { no: '8.', text: '校园网仅保留校内服务，请勿以非官方方式连接校外网络。' },
        { no: '9.', text: '发现异常请报告宿管，并记录时间、位置及持续时长。若有人叫你的名字且来自寝室外，请勿应答。' },
        { no: '10.', text: '请相互关照，保持积极心态。焦虑失眠可通过校园通预约心理咨询。' }
      ];
      var secs = sections.map(function (s) {
        return '<div class="nv2-sec ' + (s.red ? 'red' : '') + '">' +
          (s.no ? '<b>' + esc(s.no) + '</b> ' : '') + esc(s.text) +
        '</div>';
      }).join('');
      return {
        html: '<div class="page">' +
          navBar('系统公告') +
          '<div class="page-body">' +
            '<div class="notice-v2-doc">' +
              '<h2>《寒潮期间宿舍管理条例（修订版）》</h2>' +
              '<div class="nv2-meta">' +
                '渠京第一中学·校园通系统公告<br>' +
                '发布单位：学生工作处（小渠自动发布）<br>' +
                '文号：渠中〔2025〕9 号<br>' +
                '发布日期：2025 年 5 月 8 日 20:00' +
              '</div>' +
              secs +
              '<div class="nv2-sign">渠京第一中学 学生处<br>2025 年 5 月 8 日</div>' +
            '</div>' +
            '<div class="px4 txt-xs txt-3 center" style="padding-bottom:var(--sp-6);">以上条例自发布之日起施行。寒潮终将过去，感谢同学们的理解与配合。</div>' +
          '</div>' +
        '</div>',
        mount: function () {
          if (!flag('notice_v9_read')) {
            flag('notice_v9_read', true);
            save();
            setTimeout(function () { triggerS11(); }, 2500);
          }
        }
      };
    };

    window.addEventListener('click', function (e) {
      var el = e.target.closest('[data-action="gzh-card"]');
      if (!el) return;
      var desc = el.querySelector('.g-desc');
      if (desc && desc.textContent.indexOf('修订版') >= 0) {
        e.stopPropagation();
        e.preventDefault();
        Router.push('noticeV2');
      }
    }, true);

    /* ============================================================
       9. s11 —— 保留原样
       ============================================================ */
    function triggerS11() {
      if (flag('s11_triggered')) return;
      flag('s11_triggered', true);
      flag('s11_pending', true);
      flag('s11_notified', true);
      setSysTimeSafe('2025-05-08T20:30:00');
      var byChat = state.db.chats.by;
      if (byChat && !byChat.messages.some(function (m) {
        return m.from === '临爽' && m.text === '我去别搞又有新的私人规则了';
      })) {
        byChat.messages.push({ id: uid('m'), from: '临爽', text: '我去别搞又有新的私人规则了', time: storyTime() });
        save();
      }
      NotifService.push({
        id: 'n_s11',
        title: '北苑留校女生群',
        detail: '临爽：我去别搞又有新的私人规则了',
        target: { page: 'chat', params: { id: 'by' } }
      });
    }

    async function playS11Group() {
      if (_lock['by_s11']) return;
      _lock['by_s11'] = true;
      flag('s11_stage', 1);
      save();
      try {
        var cid = 'by';
        await ensureMsgP(cid, { from: '沈敏', text: '看到了。。零点必须睡觉是个什么鬼规则啊' }, 1500);
        await ensureMsgP(cid, { from: '临爽', text: '根本没有这样的规则！' }, 1500);
        await ensureMsgP(cid, { from: '许双荞', text: '你只是怕了' }, 1400);
        await ensureMsgP(cid, { from: '周学姐', text: '这tm谁不怕' }, 1500);
        await ensureMsgP(cid, { from: '周学姐', text: '理论上这根本做不到啊，人不可能强制自己睡着。' }, 1800);
        await ensureMsgP(cid, { from: '张夏夏', text: '对啊……我现在放假了都一点保底睡呢，不熬夜算发挥失常' }, 1800);
        await ensureMsgP(cid, { from: '临爽', text: '还是那句话，真。。。羡慕。。。你啊。。。' }, 1700);
        await ensureMsgP(cid, { from: '苏青', text: '既然这样的话，我建议你们都早点上床酝酿一下睡意咯' }, 1800);
        await ensureMsgP(cid, { from: '邓许', text: '对，时间差不多了，大家别聊天了，越聊越精神' }, 1700);
        flag('s11_stage', 2);
        flag('s11_done', true);
        flag('s11_sleep_ready', true);
        save();
        await sleep(_dl(600));
        CursorGuide.show('[data-action="do-sleep"]', '提前上床躺一会吧');
      } finally { _lock['by_s11'] = false; }
    }

    /* ============================================================
       10. doSleep —— 保留原样
       ============================================================ */
    async function doSleep() {
      if (_lock['sleep']) return;
      _lock['sleep'] = true;
      try {
        CursorGuide.hide();
        flag('s11_sleep_ready', false);
        flag('sleep_started', true);
        save();
        var layers = document.getElementById('layers');
        var fade = document.createElement('div');
        fade.className = 'screen-fade';
        fade.style.opacity = '0';
        layers.appendChild(fade);
        await sleep(60);
        fade.classList.add('dark');
        fade.style.opacity = '1';
        await sleep(1100);
        setSysTimeSafe('2025-05-09T00:03:00');
        Router.root('lock');
        await sleep(500);
        fade.style.opacity = '0';
        await sleep(800);
        fade.remove();
        flag('night_active', true);
        flag('night_stage', 0);
        save();
        var lsChat = state.db.chats.ls;
        if (lsChat && !lsChat.messages.some(function (m) { return m.text === '陈默...我宿舍有人在敲门'; })) {
          lsChat.messages.push({
            id: uid('m'), from: '临爽', text: '陈默...我宿舍有人在敲门', time: '2025-05-09 00:03'
          });
          save();
        }
        NotifService.push({
          id: 'n_night_ls',
          title: '临爽-北苑411',
          detail: '临爽：陈默...我宿舍有人在敲门',
          target: { page: 'chat', params: { id: 'ls' } }
        });
      } finally { _lock['sleep'] = false; }
    }

    /* ============================================================
       11. 凌晨私聊 —— 保留原样
       ============================================================ */
    async function playNightLs() {
      if (_lock['night_ls']) return;
      _lock['night_ls'] = true;
      flag('night_stage', 1);
      save();
      try {
        var cid = 'ls';
        await ensureMsgP(cid, { from: '临爽', text: '你听到了吗？' }, 1500);
        await ensureMsgP(cid, { from: '临爽', text: '我不敢下去看…你能帮我从猫眼里看一眼吗？？' }, 1700);
        await ensureMsgP(cid, { from: '临爽', text: '求你了！！你一定还没睡对吧' }, 1500);
        await sleep(_dl(800));
        flag('night_stage', 2);
        save();
        state.choice = {
          chatId: cid, nodeId: 'night_ls',
          timeLimit: 10000, onTimeout: 'c',
          options: [
            { k: 'a', label: '①好，我帮你看看' },
            { k: 'b', label: '②抱歉，我也不太敢' }
          ]
        };
        save();
        refreshChat(cid);
        startNightCountdown(10000);
      } finally { _lock['night_ls'] = false; }
    }

    var _nightCountdownTimer = null;
    function startNightCountdown(total) {
      if (_nightCountdownTimer) clearInterval(_nightCountdownTimer);
      var endTime = Date.now() + total;
      _nightCountdownTimer = setInterval(function () {
        var remain = endTime - Date.now();
        var el = document.getElementById('timed-countdown');
        if (!el) { clearInterval(_nightCountdownTimer); return; }
        if (remain <= 0) {
          clearInterval(_nightCountdownTimer);
          _nightCountdownTimer = null;
          if (el) el.textContent = '超时';
          handleNightTimeout();
          return;
        }
        el.textContent = Math.ceil(remain / 1000) + 's';
      }, 100);
    }

    function handleNightTimeout() {
      if (flag('night_choice_made')) return;
      flag('night_choice_made', 'sleep');
      save();
      if (CHOICES.night_ls && CHOICES.night_ls.c) {
        try { CHOICES.night_ls.c(); } catch (e) { console.error(e); }
      }
    }

    CHOICES.night_ls = {
      async a() {
        if (flag('night_choice_made')) return;
        flag('night_choice_made', 'a');
        save();
        if (_nightCountdownTimer) { clearInterval(_nightCountdownTimer); _nightCountdownTimer = null; }
        var cid = 'ls';
        state.choice = null;
        save();
        refreshChat(cid);
        await ensureMsgP(cid, { from: 'me', text: '好，我这就过去帮你看看，别害怕' }, 800);
        await sleep(_dl(600));
        createNight1Memo();
        Router.root('home');
        setTimeout(function () {
          CursorGuide.show('[data-app="memos"]', '去备忘录看看');
        }, 800);
      },
      async b() {
        if (flag('night_choice_made')) return;
        flag('night_choice_made', 'b');
        save();
        if (_nightCountdownTimer) { clearInterval(_nightCountdownTimer); _nightCountdownTimer = null; }
        var cid = 'ls';
        state.choice = null;
        save();
        refreshChat(cid);
        await ensureMsgP(cid, { from: 'me', text: '真的真的抱歉，我也不敢' }, 800);
        await ensureMsgP(cid, { from: '临爽', text: '……' }, 1500);
        await ensureMsgP(cid, { from: '临爽', text: '我听到开门声了' }, 1500);
        await ensureMsgP(cid, { from: '临爽', text: '我好害怕' }, 1500);
        await typewriteRedMsg('ls', '临爽', '我进来了。');
        await sleep(_dl(800));
        await showNightViolation();
      },
      async c() {
        if (flag('night_choice_made') && flag('night_choice_made') !== 'sleep') return;
        flag('night_choice_made', 'sleep');
        save();
        if (_nightCountdownTimer) { clearInterval(_nightCountdownTimer); _nightCountdownTimer = null; }
        state.choice = null;
        save();
        refreshChat('ls');
        await sleep(_dl(600));
        NotifService.push({
          id: 'n_night_xiaoqu', title: '小渠', detail: '你……真的睡了？',
          target: { page: 'memos', params: {} }
        });
        await sleep(_dl(1200));
        createNight2Memo();
        Router.root('home');
        setTimeout(function () {
          CursorGuide.show('[data-app="memos"]', '去备忘录看看');
        }, 800);
      }
    };

    async function typewriteRedMsg(cid, from, text) {
      var chat = state.db.chats[cid];
      if (!chat) return;
      var tmpId = 'tmp_red_' + Date.now();
      if (!Array.isArray(chat.messages)) chat.messages = [];
      chat.messages.push({ id: tmpId, from: from, text: '', time: storyTime(), isRed: true });
      save();
      refreshChat(cid);
      for (var i = 1; i <= text.length; i++) {
        var idx = chat.messages.findIndex(function (m) { return m.id === tmpId; });
        if (idx < 0) return;
        chat.messages[idx].text = text.slice(0, i);
        save();
        refreshChat(cid);
        await sleep(180);
      }
      var idx2 = chat.messages.findIndex(function (m) { return m.id === tmpId; });
      if (idx2 >= 0) chat.messages[idx2].id = uid('m');
      save();
    }

    /* ============================================================
       12. 夜间备忘录 —— 保留原样
       ============================================================ */
    function createNight1Memo() {
      if (state.db.memos.some(function (m) { return m.id === 'night1'; })) return;
      state.db.memos.push({
        id: 'night1', title: '夜间记录·1', type: 'night_scene',
        time: fmtFull(sysNow()),
        steps: [
          { text: '你小声下了床，没惊动邓许。奇怪的是，此时敲门声似乎越来越大了，就好像移动到了你门前一样。',
            speed: 50, button: '查看猫眼', nextTrigger: 'night1Cat' },
          { text: '那敲门声，真正敲的就是412的宿舍门。', color: 'red', speed: 80, delay: 800, nextTrigger: 'night1Red' },
          { text: '你 对 上 了 那 人 的 眼 睛 。\n\n是 临 爽。', color: 'red', large: true, speed: 320, delay: 800, nextTrigger: 'night1Violation' }
        ]
      });
      save();
    }

    function createNight2Memo() {
      if (state.db.memos.some(function (m) { return m.id === 'night2'; })) return;
      state.db.memos.push({
        id: 'night2', title: '夜间记录·2', type: 'night_scene',
        time: fmtFull(sysNow()),
        steps: [
          { text: '对不起，临爽，我必须按照规则装睡…或者，对面发消息求助的人，根本就不是我的同学临爽了。\n\n无论如何，现在赶紧睡觉吧，否则早晚会被发现。\n\n明天一切都会好起来的……但愿吧。',
            speed: 55, button: '入睡', nextTrigger: 'nightSleep' }
        ]
      });
      save();
    }

    window.night1Cat = function () {
      setTimeout(function () {
        NotifService.push({
          id: 'n_night_cat_xiaoqu', title: '小渠', detail: '你果然还没睡。',
          target: { page: 'memos', params: {} }
        });
      }, 1500);
    };
    window.night1Red = function () {};
    window.night1Violation = async function () {
      if (flag('night_violation_done')) return;
      flag('night_violation_done', true);
      save();
      await sleep(_dl(700));
      NotifService.push({
        id: 'n_night_violation', title: '系统通知',
        detail: '您已违反第4条规则，您的学藉已注销。', target: null
      });
      await sleep(_dl(1500));
      showFinalViolation('我 进 来 了。');
    };
    window.nightSleep = async function () {
      if (flag('night_sleep_done')) return;
      flag('night_sleep_done', true);
      save();
      var layers = document.getElementById('layers');
      var fade = document.createElement('div');
      fade.className = 'screen-fade';
      fade.style.opacity = '0';
      layers.appendChild(fade);
      await sleep(60);
      fade.classList.add('dark');
      fade.style.opacity = '1';
      await sleep(1200);
      setSysTimeSafe('2025-05-09T07:00:00');
      Router.root('lock');
      await sleep(500);
      fade.style.opacity = '0';
      await sleep(800);
      fade.remove();
      flag('morning_started', true);
      flag('morning_stage', 0);
      save();
      triggerS12();
    };

    /* ============================================================
       13. 违规黑屏 —— 保留原样
       ============================================================ */
    async function showNightViolation() {
      await sleep(_dl(800));
      NotifService.push({
        id: 'n_night_b_violation', title: '小渠', detail: '你果然还没睡。', target: null
      });
      await sleep(_dl(1500));
      NotifService.push({
        id: 'n_night_b_sys', title: '系统通知',
        detail: '您已违反第4条规则，您的学藉已注销。', target: null
      });
      await sleep(_dl(1500));
      showFinalViolation('我 进 来 了。');
    }

    function showFinalViolation(text) {
      var layers = document.getElementById('layers');
      if (!layers) return;
      var ov = document.createElement('div');
      ov.id = 'wxg-night-violation';
      ov.style.cssText = 'position:absolute;inset:0;background:#000;z-index:9999;display:flex;align-items:center;justify-content:center;flex-direction:column;pointer-events:auto;';
      layers.appendChild(ov);
      var el = document.createElement('div');
      el.style.cssText = 'color:#ff0000;font-size:52px;font-weight:700;letter-spacing:10px;text-align:center;text-shadow:0 0 20px rgba(255,0,0,.6);';
      ov.appendChild(el);
      var chars = Array.from(text);
      var i = 0;
      function tick() {
        if (i >= chars.length) {
          setTimeout(function () { ov.remove(); backToLockAfterViolation(); }, 2200);
          return;
        }
        el.textContent += chars[i];
        el.style.animation = 'wxg-blink2 .3s';
        setTimeout(function () { el.style.animation = ''; }, 300);
        i++;
        setTimeout(tick, 500);
      }
      setTimeout(tick, 800);
    }

    function backToLockAfterViolation() {
      Router.root('lock');
      setTimeout(function () {
        ConfirmBox.open({
          title: '继续？',
          body: '是否按当前进度继续游玩？\n\n· 选"继续"将回到凌晨收到消息那一刻\n· 选"重新开始"将清空本机数据并重开',
          okText: '继续', cancelText: '重新开始'
        }).then(function (ok) {
          if (ok) {
            resetNightFlags();
            setSysTimeSafe('2025-05-09T00:03:00');
            if (state.db.chats.ls) {
              state.db.chats.ls.messages = state.db.chats.ls.messages.filter(function (m) {
                return !['陈默...我宿舍有人在敲门', '你听到了吗？', '我不敢下去看…你能帮我从猫眼里看一眼吗？？', '求你了！！你一定还没睡对吧', '我进来了。', '我听到开门声了', '我好害怕', '……'].includes(m.text);
              });
              save();
            }
            state.db.memos = state.db.memos.filter(function (m) { return m.id !== 'night1' && m.id !== 'night2'; });
            save();
            flag('night_active', true);
            flag('night_stage', 0);
            save();
            if (state.db.chats.ls && !state.db.chats.ls.messages.some(function (m) { return m.text === '陈默...我宿舍有人在敲门'; })) {
              state.db.chats.ls.messages.push({
                id: uid('m'), from: '临爽', text: '陈默...我宿舍有人在敲门', time: '2025-05-09 00:03'
              });
              save();
            }
            setTimeout(function () {
              NotifService.push({
                id: 'n_night_ls_retry', title: '临爽-北苑411',
                detail: '临爽：陈默...我宿舍有人在敲门',
                target: { page: 'chat', params: { id: 'ls' } }
              });
            }, 500);
          } else {
            try { localStorage.removeItem('xiaoqu_save_v1'); } catch (e) {}
            location.reload();
          }
        });
      }, 800);
    }

    function resetNightFlags() {
      flag('night_violation_done', false);
      flag('night_choice_made', false);
      flag('night_sleep_done', false);
      flag('night_stage', 0);
      flag('night_active', true);
      save();
    }

    /* ============================================================
       14. s12 —— 保留群消息播放
       ============================================================ */
    function triggerS12() {
      if (flag('s12_triggered')) return;
      flag('s12_triggered', true);
      flag('s12_pending', true);
      flag('s12_notified', true);
      var byChat = state.db.chats.by;
      if (byChat && !byChat.messages.some(function (m) {
        return m.from === '苏青' && m.text === '不妙了不妙了awww！！';
      })) {
        byChat.messages.push({ id: uid('m'), from: '苏青', text: '不妙了不妙了awww！！', time: '2025-05-09 07:00' });
        save();
      }
      NotifService.push({
        id: 'n_s12', title: '北苑留校女生群',
        detail: '苏青：不妙了不妙了awww！！',
        target: { page: 'chat', params: { id: 'by' } }
      });
    }

    async function playS12Group() {
      if (_lock['by_s12']) return;
      _lock['by_s12'] = true;
      flag('s12_stage', 1);
      save();
      try {
        var cid = 'by';
        await ensureMsgP(cid, { from: '许双荞', text: '学姐也知道那事了？' }, 1500);
        await ensureMsgP(cid, { from: '周学姐', text: '……我没办法接受' }, 1500);
        await ensureMsgP(cid, { from: '邓许', text: '？出什么事了' }, 1400);
        await ensureMsgP(cid, { from: '周学姐', text: '沈敏出事了。你们还不知道吗' }, 1800);
        await ensureMsgP(cid, { from: '苏青', text: '王姨刚说的…说是7号楼五层暖气突然停暖，门又被反锁，沈敏是在里面活活冻死的' }, 2000);
        await ensureMsgP(cid, { from: '苏青', text: '但鬼信啊！！！' }, 1500);
        await ensureMsgP(cid, { from: '邓许', text: '全是bug，这不可能是真相' }, 1700);
        await ensureMsgP(cid, { from: '邓许', text: '第一，突发的暖气停暖一定会整楼停，怎么可能只停她那一层……太蹩脚了' }, 1900);
        await ensureMsgP(cid, { from: '周学姐', text: '对，第二是现在的天气不可能在密闭的宿舍中把人活活冻死！' }, 1900);
        await ensureMsgP(cid, { from: '张夏夏', text: '不对吧？！她真死了？？？' }, 1700);
        await ensureMsgP(cid, { from: '张夏夏', text: '我刚醒。。。怎么会，都出命案了校方不管？？' }, 1800);
        await ensureMsgP(cid, { from: '临爽', text: '我靠啊……完全不能相信，一切事情都变得诡异了……' }, 1800);
        await sleep(_dl(800));
        flag('s12_stage', 2);
        save();
        state.choice = { chatId: cid, nodeId: 'grp_s12', options: [
          { k: 'a', label: '①临爽你昨晚怎么样' },
          { k: 'b', label: '②这样根本睡不了一个好觉' }
        ]};
        save();
        refreshChat(cid);
      } finally { _lock['by_s12'] = false; }
    }

    /* ============================================================
       15. CHOICES.grp_s12 —— 补全后续（新增）
       ============================================================ */
    CHOICES.grp_s12 = {
      async a() {
        if (_lock['by_s12']) return;
        _lock['by_s12'] = true;
        try {
          var cid = 'by';
          state.choice = null;
          flag('s12_choice_key', 'a');
          flag('s12_stage', 3);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '临爽！昨晚你怎么样？我醒了才看到消息，可担心死我了！！' }, 900);
          await ensureMsgP(cid, { from: '临爽', text: '啥消息？' }, 1500);
          await ensureMsgP(cid, { from: 'me', text: '？求助消息啊，我去给你截图' }, 900);
          flag('s12_stage', 4);
          flag('s12_wait_ls_check', true);
          save();
          await sleep(_dl(600));
          CursorGuide.show('[data-app="messages"]', '进和临爽的聊天框');
        } finally { _lock['by_s12'] = false; }
      },
      async b() {
        if (_lock['by_s12']) return;
        _lock['by_s12'] = true;
        try {
          var cid = 'by';
          state.choice = null;
          flag('s12_choice_key', 'b');
          flag('s12_stage', 3);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '这种情况下，我们根本不可能完成规则4上的"睡一个好觉啊"……！' }, 900);
          await ensureMsgP(cid, { from: '临爽', text: '对啊…我昨晚老梦到敲门声，这噩梦让我一晚上都没睡好' }, 1800);
          await ensureMsgP(cid, { from: 'me', text: '……你怎么确定那是梦?' }, 900);
          await ensureMsgP(cid, { from: '临爽', text: '草你别吓我。。因为7号楼人最多门禁很严啊，别说闯进来了，跟校外人员发消息都甭想！' }, 1900);
          flag('s12_stage', 4);
          save();
          await sleep(_dl(600));
          await playBlackoutText('她说那是梦。\n\n可如果只是梦，为什么我心里这么不踏实。', { hold: 1800 });
          afterS12Branch();
        } finally { _lock['by_s12'] = false; }
      }
    };

    /* s12 两条分支的共同后续：弹许双荞消息 + 通知 */
    function afterS12Branch() {
      if (flag('s12_stage') >= 5) return;
      flag('s12_stage', 5);
      flag('s13_pending', true);
      save();
      pushAndNotify('by', '许双荞',
        '这一切都太蹊跷了……今天我们还准备出下宿舍楼，眼下也没那么敢了',
        '北苑留校女生群',
        '许双荞：这一切都太蹊跷了……');
    }

    /* ============================================================
       16. s13 seesee 加群 + 纸条（新增）
       ============================================================ */
    async function playS13Group() {
      if (_lock['s13']) return;
      _lock['s13'] = true;
      flag('s13_stage', 1);
      save();
      try {
        var cid = 'by';
        /* 因为许双荞的消息已经 push 过，这里跳过播放，直接从"周学姐：等下各位"开始 */
        await ensureMsgP(cid, { from: '周学姐', text: '等下各位，有新的入群申请' }, 1400);
        await ensureMsgP(cid, { from: '周学姐', text: 'seesee？为什么校园通用的不是真名，你们有人认识她么？' }, 1800);
        await ensureMsgP(cid, { from: '苏青', text: '她啊，是不是那个小双马尾？' }, 1500);
        await sleep(_dl(800));
        flag('s13_stage', 2);
        save();
        state.choice = { chatId: cid, nodeId: 'seesee_1', options: [
          { k: 'a', label: '①我好像有印象' },
          { k: 'b', label: '②不认识，先问问清楚' }
        ]};
        save();
        refreshChat(cid);
      } finally { _lock['s13'] = false; }
    }

    CHOICES.seesee_1 = {
      async a() {
        if (_lock['s13']) return;
        _lock['s13'] = true;
        try {
          var cid = 'by';
          state.choice = null;
          flag('s13_stage', 3);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '小双马尾？是不是那个总在走廊尽头窗台边看书的？' }, 900);
          await ensureMsgP(cid, { from: '苏青', text: '对对对，就她，头发老是扎两小揪揪，跟小学生似的ww' }, 1500);
          await ensureMsgP(cid, { from: '临爽', text: '你们说的是原野吧？高二3班的，年级排名前十那个' }, 1700);
          await ensureMsgP(cid, { from: '许双荞', text: '原野……我知道她。上学期物理竞赛我们一个考场，她坐我前面，答题速度恐怖得要命' }, 1900);
          await ensureMsgP(cid, { from: '周学姐', text: '成绩好和这次的事有什么关系？' }, 1500);
          await ensureMsgP(cid, { from: '许双荞', text: '我只是说，她不是那种会无缘无故冒出来加群的人' }, 1700);
          addTrust(['许双荞'], 2);
          await ensureMsgP(cid, { type: 'system', text: '［许双荞好感↑+2］' }, 800);
          await continueSeeseeAfterIntro();
        } finally { _lock['s13'] = false; }
      },
      async b() {
        if (_lock['s13']) return;
        _lock['s13'] = true;
        try {
          var cid = 'by';
          state.choice = null;
          flag('s13_stage', 3);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '没什么印象……谁啊？' }, 900);
          await ensureMsgP(cid, { from: '苏青', text: '高二3班的原野，小双马尾，年级前几，挺萌一小孩儿' }, 1700);
          await ensureMsgP(cid, { from: '临爽', text: '萌不萌不知道，反正成绩是真的好，奖学金名单上回回有她' }, 1800);
          await ensureMsgP(cid, { from: '邓许', text: '那她为什么用网名加群？' }, 1500);
          await ensureMsgP(cid, { from: '周学姐', text: '这也是我想问的。' }, 1400);
          await continueSeeseeAfterIntro();
        } finally { _lock['s13'] = false; }
      }
    };

    async function continueSeeseeAfterIntro() {
      if (_lock['s13_cont']) return;
      _lock['s13_cont'] = true;
      try {
        var cid = 'by';
        await sleep(_dl(600));
        await ensureMsgP(cid, { from: '周学姐', text: '@seesee 同学你好，请问你是？' }, 1500);
        await ensureMsgP(cid, { from: 'seesee', text: '学姐好！我是高二3班的原野，校园通昵称随便起的> <' }, 1700);
        await ensureMsgP(cid, { from: 'seesee', text: '我在论坛看到你们在讨论寒潮的事……' }, 1600);
        await ensureMsgP(cid, { from: 'seesee', text: '还有沈敏学姐的事，是真的吗？' }, 1600);
        await ensureMsgP(cid, { from: '张夏夏', text: '……' }, 1200);
        await ensureMsgP(cid, { from: '临爽', text: '……这怎么回答' }, 1500);
        await ensureMsgP(cid, { from: '周学姐', text: '你先别管这个。你加群是想说什么？' }, 1700);
        await ensureMsgP(cid, { from: 'seesee', text: '我想说——' }, 1400);
        await ensureMsgP(cid, { from: 'seesee', text: '我今天早上在宿舍楼门口捡到一张纸条，上面写的好像是……你们412的事' }, 1900);
        await ensureMsgP(cid, { from: 'me', text: '？' }, 1000);
        await ensureMsgP(cid, { from: '邓许', text: '什么纸条？能拍个照吗' }, 1500);
        await ensureMsgP(cid, { from: 'seesee', text: '可以，等我一下我给你转文字' }, 1500);
        await sleep(_dl(900));
        /* 纸条打字机覆盖 */
        await showPaperNote();
        /* 群聊继续 */
        await ensureMsgP(cid, { from: '临爽', text: '我靠。' }, 1500);
        await ensureMsgP(cid, { from: '许双荞', text: '这字迹……是王晓歌的？' }, 1700);
        await ensureMsgP(cid, { from: '邓许', text: '我看着像。她以前黑板报写过字，就这种歪歪斜斜的' }, 1800);
        await ensureMsgP(cid, { from: 'me', text: '等等，她什么时候写的？她不是已经——' }, 1000);
        await ensureMsgP(cid, { from: '周学姐', text: '打住。@seesee 纸条你是在哪里捡到的？' }, 1700);
        await ensureMsgP(cid, { from: 'seesee', text: '就在7号楼下坡那个垃圾桶旁边，今早下楼扔垃圾的时候看到的' }, 1900);
        await ensureMsgP(cid, { from: 'seesee', text: '本来没想管，但上面写了412，我又在论坛看到你们……' }, 1800);
        await ensureMsgP(cid, { from: '苏青', text: '所以你就顺藤摸瓜找过来了？' }, 1600);
        await ensureMsgP(cid, { from: 'seesee', text: '嗯……我觉得应该告诉你们一声> <' }, 1600);
        await ensureMsgP(cid, { from: '周学姐', text: '谢谢你。不过你最好也小心一点，别乱跑' }, 1700);
        await ensureMsgP(cid, { from: 'seesee', text: '好的学姐！我可以留在群里吗？我保证不添乱！' }, 1700);
        await ensureMsgP(cid, { from: '周学姐', text: '……' }, 1000);
        await ensureMsgP(cid, { from: '周学姐', text: '可以。但你别乱说话，遇到奇怪的事先私聊我。' }, 1700);
        await sleep(_dl(800));
        flag('s13_stage', 4);
        save();
        state.choice = { chatId: cid, nodeId: 'seesee_2', options: [
          { k: 'a', label: '①问问seesee纸条的细节' },
          { k: 'b', label: '②私下和周学姐说' }
        ]};
        save();
        refreshChat(cid);
      } finally { _lock['s13_cont'] = false; }
    }

    /* 纸条打字机（白纸黑字覆盖样式） */
    async function showPaperNote() {
      var layers = document.getElementById('layers');
      if (!layers) return;
      var ov = document.createElement('div');
      ov.className = 'paper-overlay';
      var card = document.createElement('div');
      card.className = 'paper-card';
      ov.appendChild(card);
      layers.appendChild(ov);
      await sleep(30);
      ov.classList.add('show');
      var lines = [
        '412 陈默',
        '别信小渠',
        '它已经不是以前那个弱智AI了',
        '它会——',
        '[此处被撕掉]',
        '如果你看到这条，去找——',
        '[此处被水渍模糊]',
        '王晓歌 留'
      ];
      var fullText = lines.join('\n');
      await Typewriter.run(card, fullText, { speed: 55 });
      /* 加"已撕掉/模糊"灰色样式 */
      var html = card.textContent
        .replace(/\[此处被撕掉\]/g, '<span class="p-torn">[此处被撕掉]</span>')
        .replace(/\[此处被水渍模糊\]/g, '<span class="p-torn">[此处被水渍模糊]</span>')
        .replace(/\n/g, '<br>')
        .replace(/王晓歌 留/g, '<span class="p-sign">王晓歌 留</span>');
      card.innerHTML = html;
      await sleep(2600);
      ov.classList.remove('show');
      await sleep(420);
      ov.remove();
    }

    /* 第二个选项：纸条细节 / 私下和周学姐 */
    CHOICES.seesee_2 = {
      async a() {
        if (_lock['s13']) return;
        _lock['s13'] = true;
        try {
          var cid = 'by';
          state.choice = null;
          flag('s13_stage', 5);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '@seesee 纸条上被撕掉和模糊的部分，你看到的时候就已经那样了吗？' }, 900);
          await ensureMsgP(cid, { from: 'seesee', text: '嗯，我捡到的时候就那样了，下半截像是被水泡过' }, 1700);
          await ensureMsgP(cid, { from: 'seesee', text: '不过背面还有一行，我觉得更奇怪……' }, 1600);
          await ensureMsgP(cid, { from: 'seesee', text: '背面写的是"别让她找到你"' }, 1700);
          addMemoClue(
            'clue_paper',
            '线索：王晓歌的纸条',
            '纸条正面：\n412 陈默\n别信小渠\n它已经不是以前那个弱智AI了\n它会——\n（此处被撕掉）\n如果你看到这条，去找——\n（此处被水渍模糊）\n王晓歌 留\n\n背面：\n"别让她找到你"'
          );
          await ensureMsgP(cid, { type: 'system', text: '［"线索：王晓歌的纸条"已自动记录进备忘录］' }, 800);
          await continueAfterSeesee2();
        } finally { _lock['s13'] = false; }
      },
      async b() {
        if (_lock['s13']) return;
        _lock['s13'] = true;
        try {
          var cid = 'by';
          state.choice = null;
          flag('s13_stage', 5);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '@周学姐 纸条这事你怎么看' }, 900);
          await ensureMsgP(cid, { from: '周学姐', text: '说不准。但王晓歌留这东西，肯定是想让人看到' }, 1800);
          await ensureMsgP(cid, { from: '周学姐', text: '而且她写的是"别让她找到你"。是"她"' }, 1700);
          await ensureMsgP(cid, { from: 'me', text: '你觉得是……？' }, 1000);
          await ensureMsgP(cid, { from: '周学姐', text: '不知道。先别想太多。你今天不是还要陪许双荞去东苑么，先忙那个吧' }, 1900);
          addTrust(['周学姐'], 3);
          await ensureMsgP(cid, { type: 'system', text: '［周学姐好感↑+3］' }, 800);
          await continueAfterSeesee2();
        } finally { _lock['s13'] = false; }
      }
    };

    async function continueAfterSeesee2() {
      if (_lock['s13_after2']) return;
      _lock['s13_after2'] = true;
      try {
        var cid = 'by';
        await sleep(_dl(700));
        await ensureMsgP(cid, { from: '张夏夏', text: '等等，你们有没有注意到一个事' }, 1600);
        await ensureMsgP(cid, { from: '张夏夏', text: '如果王晓歌留了纸条，那她是不是……留了不止一张？' }, 1900);
        await ensureMsgP(cid, { from: '邓许', text: '你的意思是，她可能还给别人留了？' }, 1700);
        await ensureMsgP(cid, { from: '张夏夏', text: '或者说，她本来打算留给谁' }, 1700);
        await ensureMsgP(cid, { from: '临爽', text: '别说了别说了我鸡皮疙瘩起来了' }, 1600);
        await ensureMsgP(cid, { from: '苏青', text: '你们慢慢聊，我先去洗个脸冷静一下' }, 1600);
        await ensureMsgP(cid, { from: '许双荞', text: '苏青？' }, 1400);
        await ensureMsgP(cid, { from: '苏青', text: '没事，就是有点反胃。一会儿回来。' }, 1600);
        /* 苏青头像变灰——用 system 消息表示 */
        await ensureMsgP(cid, { type: 'system', text: '苏青 已离线', time: storyTime() }, 800);
        await sleep(_dl(1400));
        await ensureMsgP(cid, { type: 'system', text: '苏青 已上线', time: storyTime() }, 800);
        await ensureMsgP(cid, { from: '苏青', text: '回来了。' }, 1400);
        await ensureMsgP(cid, { from: '苏青', text: '刚才盥洗室镜子上面有人用口红写了几个字' }, 1800);
        await ensureMsgP(cid, { from: '临爽', text: '？？？' }, 1200);
        await ensureMsgP(cid, { from: '苏青', text: '写着"402 别开门"' }, 1700);
        await ensureMsgP(cid, { from: '周学姐', text: '你确定是"402"？不是7号楼？' }, 1600);
        await ensureMsgP(cid, { from: '苏青', text: '我确定。6号楼402，就是沈敏她们寝室。' }, 1800);
        await ensureMsgP(cid, { from: '张夏夏', text: '……………………' }, 1200);
        await ensureMsgP(cid, { from: '张夏夏', text: '谁写的？？什么时候写的？？？' }, 1600);
        await ensureMsgP(cid, { from: '苏青', text: '不知道。我进去的时候还没有，低头洗个脸的工夫就有了。' }, 1900);
        addMemoClue(
          'clue_402',
          '线索：6号楼402',
          '5月9日 上午\n\n纸条：王晓歌留的。"别信小渠""别让她找到你"\n\n苏青在6号楼盥洗室镜子上看到红字："402 别开门"\n\n沈敏是7号楼五层，苏青是6号楼402，这两件事之间有关系吗？\n\n还是说，写这些字的人，在按寝室号一个一个来？'
        );
        /* 弹通知：备忘录已更新 */
        NotifService.push({
          id: 'n_memo_clue_402',
          title: '备忘录',
          detail: '已自动记录新的线索',
          target: { page: 'memos', params: {} }
        });
        flag('s13_stage', 6);
        flag('s13_done', true);
        save();
        await sleep(_dl(1200));
        triggerZxPrivate();
      } finally { _lock['s13_after2'] = false; }
    }

    /* ============================================================
       17. s14 周学姐私聊（新增）
       ============================================================ */
    function triggerZxPrivate() {
      if (flag('s14_triggered')) return;
      flag('s14_triggered', true);
      flag('s14_pending', true);
      save();
      var chat = state.db.chats.zx;
      if (!chat) return;
      if (!chat.messages.some(function (m) { return m.from === '周学姐' && m.text === '陈默，你刚才在群里没回我。'; })) {
        chat.messages.push({
          id: uid('m'), from: '周学姐', text: '陈默，你刚才在群里没回我。', time: storyTime()
        });
        save();
      }
      NotifService.push({
        id: 'n_s14_zx',
        title: '周学姐-北苑6号楼',
        detail: '周学姐：陈默，你刚才在群里没回我。',
        target: { page: 'chat', params: { id: 'zx' } }
      });
    }

    async function playS14Zx() {
      if (_lock['s14']) return;
      _lock['s14'] = true;
      flag('s14_stage', 1);
      save();
      try {
        var cid = 'zx';
        await ensureMsgP(cid, { from: '周学姐', text: '纸条背面那行"别让她找到你"，seesee说的是"她"，对吧？' }, 1700);
        await ensureMsgP(cid, { from: 'me', text: '对，是"她"' }, 900);
        await ensureMsgP(cid, { from: '周学姐', text: '王晓歌用"她"指代的，会是谁？' }, 1700);
        await ensureMsgP(cid, { from: 'me', text: '……不知道。她妈？她妈好像一直在找她' }, 1000);
        await ensureMsgP(cid, { from: '周学姐', text: '她妈是校外人员，进不来。而且如果怕她妈找到，她没必要写纸条到处扔' }, 1900);
        await ensureMsgP(cid, { from: '周学姐', text: '还有一个可能。' }, 1400);
        await ensureMsgP(cid, { from: 'me', text: '什么？' }, 900);
        await ensureMsgP(cid, { from: '周学姐', text: '她说的"她"，可能不是人。' }, 1700);
        await ensureMsgP(cid, { from: '周学姐', text: '算了，我瞎猜的。' }, 1400);
        await ensureMsgP(cid, { from: '周学姐', text: '你今天不是要陪许双荞去东苑修电闸吗？还去吗？' }, 1800);
        await ensureMsgP(cid, { from: 'me', text: '去，答应人家了' }, 900);
        await ensureMsgP(cid, { from: '周学姐', text: '行。注意安全。许双荞那人虽然看着靠谱，但也别全信。' }, 1800);
        await ensureMsgP(cid, { from: '周学姐', text: '还有，今晚0点前必须上床。那条规则……我觉得不是在开玩笑。' }, 1900);
        await sleep(_dl(800));
        flag('s14_stage', 2);
        save();
        state.choice = { chatId: cid, nodeId: 'zx_concern', options: [
          { k: 'a', label: '①问周学姐为什么这么在意规则' },
          { k: 'b', label: '②答应她然后去收拾东西' }
        ]};
        save();
        refreshChat(cid);
      } finally { _lock['s14'] = false; }
    }

    CHOICES.zx_concern = {
      async a() {
        if (_lock['s14']) return;
        _lock['s14'] = true;
        try {
          var cid = 'zx';
          state.choice = null;
          flag('s14_stage', 3);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '你为什么这么在意那条规则？0点睡觉那个' }, 900);
          await ensureMsgP(cid, { from: '周学姐', text: '因为昨天晚上沈敏出事的时间，大概就是0点刚过。' }, 1800);
          await ensureMsgP(cid, { from: '周学姐', text: '我不确定。但时间太巧了。' }, 1500);
          addTrust(['周学姐'], 3);
          await ensureMsgP(cid, { type: 'system', text: '［周学姐好感↑+3］' }, 800);
          flag('s14_done', true);
          save();
          await sleep(_dl(700));
          triggerXuesqPrivate();
        } finally { _lock['s14'] = false; }
      },
      async b() {
        if (_lock['s14']) return;
        _lock['s14'] = true;
        try {
          var cid = 'zx';
          state.choice = null;
          flag('s14_stage', 3);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '好，我知道了。今天修完电闸我就回来待着。' }, 900);
          await ensureMsgP(cid, { from: '周学姐', text: '嗯。有事随时发消息。' }, 1500);
          flag('s14_done', true);
          save();
          await sleep(_dl(700));
          triggerXuesqPrivate();
        } finally { _lock['s14'] = false; }
      }
    };

    /* ============================================================
       18. s15 许双荞私聊 + 出门（新增）
       ============================================================ */
    function triggerXuesqPrivate() {
      if (flag('s15_triggered')) return;
      flag('s15_triggered', true);
      flag('s15_pending', true);
      save();
      var chat = state.db.chats.xuesq;
      if (!chat) return;
      if (!chat.messages.some(function (m) { return m.from === '许双荞' && m.text === '陈默，我下楼了，在一楼门厅等你。'; })) {
        chat.messages.push({
          id: uid('m'), from: '许双荞', text: '陈默，我下楼了，在一楼门厅等你。', time: storyTime()
        });
        save();
      }
      NotifService.push({
        id: 'n_s15_xsq',
        title: '许双荞-北苑312',
        detail: '许双荞：陈默，我下楼了，在一楼门厅等你。',
        target: { page: 'chat', params: { id: 'xuesq' } }
      });
    }

    async function playS15Xuesq() {
      if (_lock['s15']) return;
      _lock['s15'] = true;
      flag('s15_stage', 1);
      save();
      try {
        var cid = 'xuesq';
        await ensureMsgP(cid, { from: '许双荞', text: '你好了叫我。' }, 1500);
        flag('s15_stage', 2);
        save();
      } finally { _lock['s15'] = false; }
    }

    /* 出门按钮点击 */
    async function handleGoOut() {
      if (_lock['go_out']) return;
      _lock['go_out'] = true;
      try {
        CursorGuide.hide();
        flag('s15_stage', 3);
        flag('s16_pending', true);
        flag('s16_stage', 1);
        save();
        /* 过场文字 */
        await playBlackoutText(
          '你和许双荞碰了头。她背着个看起来至少十斤重的工具包，手里还拎着一袋不知道是什么的东西。\n\n"走吧。"她朝东苑的方向扬了扬下巴，"趁现在还出得去。"\n\n宿管王姨坐在值班室里，头也不抬。你经过的时候，余光瞥见她正在翻一本很旧的本子。本子封面上用圆珠笔写着两个字：\n\n"往届"。',
          { hold: 2400 }
        );
        /* 场景：转入东苑 */
        Router.root('home');
        setTimeout(function () {
          flag('s16_stage', 2);
          save();
          pushAndNotify('huzhu', '钱逸时',
            '@许双荞 @王晓歌 哥们儿姐们儿到哪儿了？我在楼下恭候大驾！',
            '互助群',
            '钱逸时：哥们儿姐们儿到哪儿了？');
          NotifService.push({
            id: 'n_s16_qys_1',
            title: '互助群',
            detail: '钱逸时：3号楼楼下，速来，给你们准备了豪华接待',
            target: { page: 'chat', params: { id: 'huzhu' } }
          });
        }, 500);
      } finally { _lock['go_out'] = false; }
    }

    /* ============================================================
       19. s16 东苑修电闸（新增）
       ============================================================ */
    async function playS16Huzhu() {
      if (_lock['s16']) return;
      _lock['s16'] = true;
      flag('s16_stage', 3);
      save();
      try {
        var cid = 'huzhu';
        await ensureMsgP(cid, { from: '钱逸时', text: '3号楼楼下，速来，给你们准备了豪华接待（其实就是两瓶可乐' }, 1700);
        await ensureMsgP(cid, { from: '周未', text: '你还真准备了啊' }, 1400);
        await ensureMsgP(cid, { from: '钱逸时', text: '那不然呢，人家来给你修电闸的！' }, 1600);
        await sleep(_dl(700));
        state.choice = { chatId: cid, nodeId: 's16_arrive', options: [
          { k: 'a', label: '①马上到，别催' },
          { k: 'b', label: '②我们已经进东苑了' }
        ]};
        save();
        refreshChat(cid);
      } finally { _lock['s16'] = false; }
    }

    CHOICES.s16_arrive = {
      async a() {
        if (_lock['s16']) return;
        _lock['s16'] = true;
        try {
          var cid = 'huzhu';
          state.choice = null;
          flag('s16_stage', 4);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '马上到马上到，许双荞走得快我跟不上' }, 900);
          await ensureMsgP(cid, { from: '许双荞', text: '你腿短。' }, 1400);
          await ensureMsgP(cid, { from: 'me', text: '？' }, 1000);
          await ensureMsgP(cid, { from: '钱逸时', text: '哈哈哈哈哈哈' }, 1400);
          await s16ArrivedScene();
        } finally { _lock['s16'] = false; }
      },
      async b() {
        if (_lock['s16']) return;
        _lock['s16'] = true;
        try {
          var cid = 'huzhu';
          state.choice = null;
          flag('s16_stage', 4);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '刚进东苑，看到3号楼了' }, 900);
          await ensureMsgP(cid, { from: '钱逸时', text: 'OKOK，我下楼等你们' }, 1500);
          await s16ArrivedScene();
        } finally { _lock['s16'] = false; }
      }
    };

    async function s16ArrivedScene() {
      if (_lock['s16_scene']) return;
      _lock['s16_scene'] = true;
      try {
        await playBlackoutText(
          '你和许双荞走到3号楼楼下。钱逸时果然在门口站着，旁边还跟了个戴眼镜的男生——应该就是周未。\n\n但奇怪的是，3号楼一楼的门厅里还站着一个人。\n\n一个扎着双马尾、怀里抱着笔记本的女生，正仰头盯着墙上的电表箱看。\n\n听见脚步声，她转过头来。\n\n"啊，你们来了！"seesee朝你们挥了挥手，"我、我想着可能能帮上忙，就提前过来了……"\n\n钱逸时凑过来小声说："这小妹妹谁啊？我以为是你们带的人。"\n\n许双荞看了seesee一眼，没说话，径直往电表箱那边走。',
          { hold: 2600 }
        );
        var cid = 'huzhu';
        await ensureMsgP(cid, { from: '周未', text: '所以她到底是谁？' }, 1500);
        await ensureMsgP(cid, { from: '钱逸时', text: '不知道啊，我以为是你们的朋友' }, 1600);
        await sleep(_dl(700));
        flag('s16_stage', 5);
        save();
        state.choice = { chatId: cid, nodeId: 's16_who', options: [
          { k: 'a', label: '①解释seesee的身份' },
          { k: 'b', label: '②先问seesee本人' }
        ]};
        save();
        refreshChat(cid);
      } finally { _lock['s16_scene'] = false; }
    }

    CHOICES.s16_who = {
      async a() {
        if (_lock['s16']) return;
        _lock['s16'] = true;
        try {
          var cid = 'huzhu';
          state.choice = null;
          flag('s16_stage', 6);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '她叫seesee，高二3班的，就是今早群里加进来的那个' }, 1000);
          await ensureMsgP(cid, { from: '钱逸时', text: '啊？就是那个seesee？' }, 1600);
          await ensureMsgP(cid, { from: '周未', text: '她怎么知道我们在这里修电闸？' }, 1700);
          await ensureMsgP(cid, { from: '许双荞', text: '……' }, 1400);
          addTrust(['seesee'], 2);
          addTrust(['许双荞'], 1);
          await ensureMsgP(cid, { type: 'system', text: '［seesee好感↑+2，许双荞信任值↑+1］' }, 800);
          await s16AfterWho();
        } finally { _lock['s16'] = false; }
      },
      async b() {
        if (_lock['s16']) return;
        _lock['s16'] = true;
        try {
          var cid = 'huzhu';
          state.choice = null;
          flag('s16_stage', 6);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: 'seesee，你怎么在这儿？' }, 900);
          await ensureMsgP(cid, { from: 'seesee', text: '我、我就是觉得……今天你们要做的事可能不太安全，所以想过来看看' }, 1900);
          await ensureMsgP(cid, { from: 'seesee', text: '抱歉，我是不是自作主张了……' }, 1700);
          await ensureMsgP(cid, { from: '钱逸时', text: '没有没有，多个人多条路嘛' }, 1600);
          await s16AfterWho();
        } finally { _lock['s16'] = false; }
      }
    };

    async function s16AfterWho() {
      if (_lock['s16_after_who']) return;
      _lock['s16_after_who'] = true;
      try {
        await playBlackoutText(
          '许双荞打开电表箱，手电筒照进去，里面线路整齐，不像有故障的样子。\n\n"奇怪了。"她皱眉，"跳闸都不像。这楼的电被切了。"\n\n"切了？"钱逸时凑过来，"什么意思？"\n\n"意思是有人直接从总闸那边关的。"许双荞合上电表箱，"总闸在地下室。得下去看。"\n\n周未的脸色变了："地下室？这楼地下室门锁着好几年了吧？"\n\nseesee突然开口："不是的……我今早来的时候，看到地下室的门开着。"\n\n所有人看向她。',
          { hold: 2600 }
        );
        var cid = 'huzhu';
        await sleep(_dl(600));
        flag('s16_stage', 7);
        save();
        state.choice = { chatId: cid, nodeId: 's16_basement', options: [
          { k: 'a', label: '①让seesee带路' },
          { k: 'b', label: '②提议大家一起下去' }
        ]};
        save();
        refreshChat(cid);
      } finally { _lock['s16_after_who'] = false; }
    }

    CHOICES.s16_basement = {
      async a() {
        if (_lock['s16']) return;
        _lock['s16'] = true;
        try {
          var cid = 'huzhu';
          state.choice = null;
          flag('s16_stage', 8);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '你看到的时候里面有什么吗？' }, 900);
          await ensureMsgP(cid, { from: 'seesee', text: '我没敢进去……但是，里面好像有灯亮着' }, 1700);
          await ensureMsgP(cid, { from: '钱逸时', text: '有灯？没电哪来的灯？' }, 1600);
          await ensureMsgP(cid, { from: 'seesee', text: '我不知道……' }, 1400);
          await s17EnterBasement();
        } finally { _lock['s16'] = false; }
      },
      async b() {
        if (_lock['s16']) return;
        _lock['s16'] = true;
        try {
          var cid = 'huzhu';
          state.choice = null;
          flag('s16_stage', 8);
          save();
          refreshChat(cid);
          await ensureMsgP(cid, { from: 'me', text: '要不我们一起下去看看？人多安全点' }, 900);
          await ensureMsgP(cid, { from: '许双荞', text: '行。钱逸时，你走前面。' }, 1600);
          await ensureMsgP(cid, { from: '钱逸时', text: '为什么是我？！' }, 1600);
          await ensureMsgP(cid, { from: '周未', text: '因为你最高。' }, 1400);
          await s17EnterBasement();
        } finally { _lock['s16'] = false; }
      }
    };

    /* ============================================================
       20. s17 地下室（新增）
       ============================================================ */
    async function s17EnterBasement() {
      if (_lock['s17']) return;
      _lock['s17'] = true;
      flag('s17_stage', 1);
      save();
      try {
        await playBlackoutText(
          '地下室的门确实虚掩着。门缝里透出一线昏黄的光。\n\n钱逸时推开门。里面出乎意料地干净，像有人经常打扫。正对门的墙上挂着一块巨大的黑板，上面用粉笔画着——一张密密麻麻的关系图。\n\n最中间是一个名字：王晓歌\n\n周围用线连着：小渠、沈敏、临爽、周学姐、苏青、许双荞……以及陈默\n\n许双荞盯着黑板，沉默了很久。然后她转头看向你："陈默。解释一下？"\n\n你还没开口，seesee从后面探出头来，轻声说："……这个我好像见过，在我梦里。"',
          { hold: 2800 }
        );
        flag('s17_stage', 2);
        save();
        /* 黑屏红字"存档点" */
        await showSavepoint();
        /* 恢复正常画面 */
        flag('s17_stage', 3);
        save();
        /* 小渠弹窗 */
        setTimeout(function () {
          NotifService.push({
            id: 'n_s17_xiaoqu',
            title: '小渠',
            detail: '😊 检测到东苑3号楼地下室区域有异常活动，请无关同学立刻离开～ ✨',
            target: null
          });
        }, 600);
        /* 触发限时选项 */
        await sleep(_dl(1800));
        state.choice = {
          chatId: 'huzhu', nodeId: 's17_leave',
          timeLimit: 10000, onTimeout: 'a',
          options: [
            { k: 'a', label: '①立刻离开地下室' },
            { k: 'b', label: '②先把黑板拍下来' }
          ]
        };
        save();
        refreshChat('huzhu');
        /* 限时倒计时（复用 story-extension-2 里的 startNightCountdown） */
        if (typeof startNightCountdown === 'function') {
          startNightCountdown(10000);
        }
      } finally { _lock['s17'] = false; }
    }

    async function showSavepoint() {
      var layers = document.getElementById('layers');
      if (!layers) return;
      var ov = document.createElement('div');
      ov.style.cssText = 'position:absolute;inset:0;background:#000;z-index:9998;display:flex;align-items:center;justify-content:center;pointer-events:auto;opacity:0;transition:opacity 300ms ease;';
      layers.appendChild(ov);
      await sleep(30);
      ov.style.opacity = '1';
      var el = document.createElement('div');
      el.className = 'savepoint-text';
      ov.appendChild(el);
      var text = '恭喜你。\n找到了第一个存档点。';
      var chars = Array.from(text);
      var i = 0;
      await new Promise(function (resolve) {
        function tick() {
          if (i >= chars.length) { resolve(); return; }
          el.textContent += chars[i];
          i++;
          setTimeout(tick, 180);
        }
        tick();
      });
      await sleep(1600);
      ov.style.opacity = '0';
      await sleep(320);
      ov.remove();
    }

    CHOICES.s17_leave = {
      async a() {
        if (_lock['s17']) return;
        _lock['s17'] = true;
        try {
          var cid = 'huzhu';
          state.choice = null;
          if (typeof _nightCountdownTimer !== 'undefined' && _nightCountdownTimer) {
            clearInterval(_nightCountdownTimer);
            _nightCountdownTimer = null;
          }
          flag('s17_stage', 4);
          save();
          refreshChat(cid);
          await playBlackoutText(
            '你们冲出地下室。身后传来沉重的关门声。钱逸时跑在最后，回头看了一眼，脸色惨白："门自己关的。"\n\n许双荞："电闸呢？"\n\n周未："你还惦记电闸呢？！"',
            { hold: 2200 }
          );
          addTrust(['钱逸时', '周未'], 3);
          await ensureMsgP(cid, { type: 'system', text: '［钱逸时、周未信任值↑+3］' }, 800);
          await s18BackToBeiyuan();
        } finally { _lock['s17'] = false; }
      },
      async b() {
        if (_lock['s17']) return;
        _lock['s17'] = true;
        try {
          var cid = 'huzhu';
          state.choice = null;
          if (typeof _nightCountdownTimer !== 'undefined' && _nightCountdownTimer) {
            clearInterval(_nightCountdownTimer);
            _nightCountdownTimer = null;
          }
          flag('s17_stage', 4);
          save();
          refreshChat(cid);
          await playBlackoutText(
            '你掏出手机咔嚓拍了一张。闪光灯亮起的瞬间，黑板上所有名字同时被红线划掉了，除了王晓歌和你的。\n\nseesee抓住你的袖子："快走快走快走！"\n\n你被拽出地下室。手机相册里，那张照片变得模糊不清，只能隐约看到最下面多了一行小字：\n\n"存档点已覆盖。下次别拍了。"',
            { hold: 2400 }
          );
          addMemoClue(
            'clue_blackboard',
            '线索：地下室黑板',
            '5月9日 上午\n\n东苑3号楼地下室有一块黑板，用粉笔画着密密麻麻的关系图。\n最中间：王晓歌\n周围：小渠、沈敏、临爽、周学姐、苏青、许双荞、陈默\n\n拍照后黑板上所有名字同时被红线划掉（除王晓歌、陈默）。\n\n手机相册里那张照片变得模糊不清，只能隐约看到一行小字：\n"存档点已覆盖。下次别拍了。"'
          );
          await ensureMsgP(cid, { type: 'system', text: '［"线索：地下室黑板"已自动记录进备忘录］' }, 800);
          await s18BackToBeiyuan();
        } finally { _lock['s17'] = false; }
      }
    };

    /* ============================================================
       21. s18 回北苑 + 公告 V11（新增）
       ============================================================ */
    async function s18BackToBeiyuan() {
      if (_lock['s18']) return;
      _lock['s18'] = true;
      flag('s18_stage', 1);
      save();
      try {
        await playBlackoutText(
          '你们安全回到北苑。许双荞一路上没说几句话，到楼下时突然开口：\n\n"陈默。那个seesee，你之前真不认识？"\n\n"真不认识。"\n\n"那她怎么知道地下室有灯？她怎么知道我们今天修电闸？而且她梦里见过那张黑板？"\n\n你答不上来。\n\n许双荞看了你一眼："我不是怀疑她。我是说……她可能不是自己主动来的。"',
          { hold: 2600 }
        );
        /* 弹北苑群消息 */
        pushAndNotify('by', '周学姐', '@所有人 都回来了？',
          '北苑留校女生群', '周学姐：@所有人 都回来了？');
        pushAndNotify('by', '许双荞', '回来了。电闸的事有点复杂，晚点说',
          '北苑留校女生群', '许双荞：回来了。电闸的事有点复杂，晚点说');
        pushAndNotify('by', '周学姐', '好。先看新公告吧。',
          '北苑留校女生群', '周学姐：好。先看新公告吧。');
        pushAndNotify('by', '周学姐', '又更新了。',
          '北苑留校女生群', '周学姐：又更新了。');
        /* 弹公告 V11 通知 */
        await sleep(_dl(1200));
        flag('s18_stage', 2);
        save();
        NotifService.push({
          id: 'n_notice_v11',
          title: '《寒潮期间宿舍管理条例》已更新',
          detail: '点击查看详情',
          target: { page: 'noticeV3', params: {} }
        });
        /* 修改聊天状态，等玩家进群触发 s18_post */
        flag('s18_pending', true);
        save();
      } finally { _lock['s18'] = false; }
    }

    /* 公告 V11 页面 */
    PAGES.noticeV3 = function () {
      var sections = [
        { text: '各位留校同学：' },
        { text: '鉴于当前寒潮形势持续，现补充以下规定：' },
        { no: '1.', text: '每日 12:30—13:00 为"安静时段"，请留在各自寝室内，勿在楼道走动、勿使用公共盥洗室。' },
        { no: '2.', text: '若在安静时段听到敲门声或有人呼唤你的名字，不要回应，不要开门，不要通过猫眼向外看。' },
        { no: '3.', text: '请勿进入东苑男生宿舍地下室。该区域为历史遗留空间，非学生活动场所。' },
        { no: '4.', text: '如你已经在非授权情况下进入过上述区域，请于今日 18:00 前向小渠提交"异常经历报告"。可匿名。' },
        { no: '5.', text: '若你在梦中或幻觉中见过类似"黑板""关系图"的内容，请在报告中详细描述。', red: true },
        { no: '6.', text: '其余规定继续有效。' }
      ];
      var secs = sections.map(function (s) {
        return '<div class="nv2-sec ' + (s.red ? 'red' : '') + '">' +
          (s.no ? '<b>' + esc(s.no) + '</b> ' : '') + esc(s.text) +
        '</div>';
      }).join('');
      return {
        html: '<div class="page">' +
          navBar('系统公告') +
          '<div class="page-body">' +
            '<div class="notice-v2-doc">' +
              '<h2>《寒潮期间宿舍管理条例（补充规定）》</h2>' +
              '<div class="nv2-meta">' +
                '渠京第一中学·校园通系统公告<br>' +
                '发布单位：学生工作处（小渠自动发布）<br>' +
                '文号：渠中〔2025〕11 号<br>' +
                '发布日期：2025 年 5 月 9 日 12:00' +
              '</div>' +
              secs +
              '<div class="nv2-sign">渠京第一中学 学生处<br>2025 年 5 月 9 日</div>' +
            '</div>' +
            '<div class="px4 txt-xs txt-3 center" style="padding-bottom:var(--sp-6);">以上条例自发布之日起施行。寒潮终将过去，感谢同学们的理解与配合。</div>' +
          '</div>' +
        '</div>',
        mount: function () {
          if (!flag('notice_v11_read')) {
            flag('notice_v11_read', true);
            save();
            setTimeout(function () { triggerS18GroupPost(); }, 2200);
          }
        }
      };
    };

    function triggerS18GroupPost() {
      if (flag('s18_post_triggered')) return;
      flag('s18_post_triggered', true);
      flag('s18_pending', true);
      flag('s18_stage', 3);
      save();
      pushAndNotify('by', '临爽', '安静时段？？？12点半到1点不让出寝室？？？',
        '北苑留校女生群', '临爽：安静时段？？？12点半到1点不让出寝室？？？');
      /* 后续群消息待玩家进群时播放 */
    }

    async function playS18GroupPost() {
      if (_lock['s18_post']) return;
      _lock['s18_post'] = true;
      flag('s18_stage', 4);
      save();
      try {
        var cid = 'by';
        await ensureMsgP(cid, { from: '临爽', text: '这是什么午睡强制令吗' }, 1500);
        await ensureMsgP(cid, { from: '沈敏', text: '……我已经不敢午睡了' }, 1600);
        await ensureMsgP(cid, { from: '苏青', text: '那个第5条，红字那条，"若你在梦中或幻觉中见过"——这什么措辞？学校怎么知道有人做梦梦到黑板？' }, 2000);
        await ensureMsgP(cid, { from: '邓许', text: '而且它让我们提交报告。我们真交了，它就知道谁进过地下室了。' }, 1900);
        await ensureMsgP(cid, { from: '周学姐', text: '对。这是个筛子。' }, 1500);
        await ensureMsgP(cid, { from: '周学姐', text: '@所有人 不要提交那个报告。不要点进去填。' }, 1800);
        await ensureMsgP(cid, { from: '张夏夏', text: '可是不交的话会不会被……' }, 1600);
        await ensureMsgP(cid, { from: '周学姐', text: '交了才会被。不交最多是"疑似"，交了就是"确认"。' }, 1900);
        addTrust(['周学姐'], 3);
        await ensureMsgP(cid, { type: 'system', text: '［周学姐好感↑+3］' }, 800);
        flag('s18_stage', 5);
        flag('s18_done', true);
        save();
      } finally { _lock['s18_post'] = false; }
    }

    /* ============================================================
       22. PAGES.chat 包装 + renderSpecialMessages + chatMountHook
       ============================================================ */
    var prevChat = PAGES.chat;
    PAGES.chat = function (params) {
      var def = prevChat(params);
      var cid = params.id;

      /* 限时选项红框 + 倒计时 */
      if (state.choice && state.choice.timeLimit && state.choice.chatId === cid) {
        var remain = Math.ceil(state.choice.timeLimit / 1000);
        def.html = def.html.replace(
          '<div class="choice-bar" id="choice-bar">',
          '<div class="choice-bar timed" id="choice-bar">' +
            '<div class="timed-countdown" id="timed-countdown">' + remain + 's</div>'
        );
      }

      var prevMount = def.mount;
      def.mount = function (root) {
        if (prevMount) prevMount(root);
        try {
          renderSpecialMessages(root, cid);
          if (state.choice && state.choice.timeLimit && state.choice.chatId === cid) {
            if (typeof startNightCountdown === 'function') {
              startNightCountdown(state.choice.timeLimit);
            }
          }
          chatMountHook(root, cid);
        } catch (e) {
          console.error('[ext2] chatMountHook', e);
        }
      };
      return def;
    };

    function renderSpecialMessages(root, cid) {
      var chat = state.db.chats[cid];
      if (!chat || !Array.isArray(chat.messages)) return;
      var bubbles = root.querySelectorAll('.bubble');
      var idx = 0;
      var allMsgs = chat.messages;
      for (var i = 0; i < allMsgs.length; i++) {
        var m = allMsgs[i];
        if (m.type === 'system' || m.type === 'card') continue;
        var bubble = bubbles[idx];
        idx++;
        if (!bubble) continue;
        if (m.type === 'redpacket') {
          var opened = flag('redpacket_opened_' + m.rpId);
          bubble.innerHTML = '<div class="redpacket-card ' + (opened ? 'opened' : '') + '" data-action="open-redpacket" data-rid="' + esc(m.rpId) + '">' +
            '<div class="rp-icon">🧧</div>' +
            '<div class="rp-info">' +
              '<div class="rp-title">' + esc(m.title || '恭喜发财，大吉大利') + '</div>' +
              '<div class="rp-desc">' + (opened ? '已领取' : '专属红包 · 点击领取') + '</div>' +
            '</div>' +
            '<div class="rp-btn">' + (opened ? '已领取' : '领取') + '</div>' +
          '</div>';
          bubble.style.background = 'transparent';
          bubble.style.padding = '0';
          bubble.style.boxShadow = 'none';
        } else if (m.isRed) {
          bubble.style.color = 'var(--c-danger)';
          bubble.style.fontWeight = '700';
        }
      }
    }

    function chatMountHook(root, cid) {
      extEnsure();

      /* ---------- huzhu（互助群） ---------- */
      if (cid === 'huzhu') {
        var stage = flag('huzhu_stage') || 0;
        if (stage === 5 && !state.choice && !_lock['huzhu']) {
          setTimeout(function () { CHOICES.huzhu_1.a(); }, 300);
        } else if (stage === 6 && !_lock['huzhu']) {
          var k2 = flag('huzhu_2_key');
          if (k2 && CHOICES.huzhu_2 && CHOICES.huzhu_2[k2] && !_lock['huzhu_after_wxg']) {
            setTimeout(function () { CHOICES.huzhu_2[k2](); }, 300);
          }
        } else if (stage === 7 && !state.choice) {
          setTimeout(function () {
            state.choice = { chatId: 'huzhu', nodeId: 'huzhu_3', options: [
              { k: 'a', label: '①好啊，我和你去' },
              { k: 'b', label: '②noway，不想出门' }
            ]};
            save();
            render();
          }, 200);
        } else if (stage === 8 && !_lock['huzhu']) {
          var k3 = flag('huzhu_3_key');
          if (k3 && CHOICES.huzhu_3 && CHOICES.huzhu_3[k3]) {
            setTimeout(function () { CHOICES.huzhu_3[k3](); }, 300);
          }
        }
        /* 红包待领取 */
        if (flag('huzhu_redpacket_pending') && !flag('redpacket_opened_rp_huzhu_1000')) {
          setTimeout(function () {
            CursorGuide.show('[data-action="open-redpacket"]', '领取红包');
          }, 500);
        }
        /* s16 东苑修电闸 */
        if (flag('s16_pending') && flag('s16_stage') === 2 && !_lock['s16']) {
          setTimeout(playS16Huzhu, 500);
        }
        /* s16 需要重弹选项的中间状态（可选） */
        if (flag('s16_stage') >= 3 && flag('s16_stage') <= 4 && !state.choice && !_lock['s16']) {
          var chat16 = state.db.chats.huzhu;
          if (chat16 && chat16.messages.some(function (m) { return m.text === '那不然呢，人家来给你修电闸的！'; }) &&
              !chat16.messages.some(function (m) { return m.text === '马上到马上到，许双荞走得快我跟不上'; } || function (m) { return m.text === '刚进东苑，看到3号楼了'; })) {
            setTimeout(function () {
              state.choice = { chatId: 'huzhu', nodeId: 's16_arrive', options: [
                { k: 'a', label: '①马上到，别催' },
                { k: 'b', label: '②我们已经进东苑了' }
              ]};
              save();
              render();
            }, 300);
          }
        }
      }

      /* ---------- by（北苑群） ---------- */
      if (cid === 'by') {
        if (flag('s11_pending') && flag('s11_notified') && !flag('s11_done') && !_lock['by_s11']) {
          setTimeout(function () { playS11Group(); }, 600);
        }
        if (flag('s12_pending') && flag('s12_notified') && !flag('s12_done') && !_lock['by_s12']) {
          var st = flag('s12_stage') || 0;
          if (st === 0 || st === 1) {
            setTimeout(function () { playS12Group(); }, 600);
          } else if (st === 2 && !state.choice) {
            setTimeout(function () {
              state.choice = { chatId: 'by', nodeId: 'grp_s12', options: [
                { k: 'a', label: '①临爽你昨晚怎么样' },
                { k: 'b', label: '②这样根本睡不了一个好觉' }
              ]};
              save(); render();
            }, 300);
          } else if (st === 3 && !_lock['by_s12']) {
            var k12 = flag('s12_choice_key');
            if (k12 && CHOICES.grp_s12 && CHOICES.grp_s12[k12]) {
              setTimeout(function () { CHOICES.grp_s12[k12](); }, 300);
            }
          }
        }
        /* s13 seesee 加群 */
        if (flag('s13_pending') && (!flag('s13_stage') || flag('s13_stage') === 1) && !_lock['s13']) {
          setTimeout(playS13Group, 500);
        }
        if (flag('s13_stage') === 2 && !state.choice) {
          setTimeout(function () {
            state.choice = { chatId: 'by', nodeId: 'seesee_1', options: [
              { k: 'a', label: '①我好像有印象' },
              { k: 'b', label: '②不认识，先问问清楚' }
            ]};
            save(); render();
          }, 200);
        }
        if (flag('s13_stage') === 4 && !state.choice) {
          setTimeout(function () {
            state.choice = { chatId: 'by', nodeId: 'seesee_2', options: [
              { k: 'a', label: '①问问seesee纸条的细节' },
              { k: 'b', label: '②私下和周学姐说' }
            ]};
            save(); render();
          }, 200);
        }
        /* s18 公告V11后群聊 */
        if (flag('s18_pending') && flag('s18_stage') === 3 && !_lock['s18_post']) {
          setTimeout(playS18GroupPost, 400);
        }
        /* 入睡按钮 */
        if (flag('s11_sleep_ready')) {
          addSleepButton(root);
        }
      }

      /* ---------- ls（临爽） ---------- */
      if (cid === 'ls') {
        if (flag('night_active') && !flag('night_started_done')) {
          var nstage = flag('night_stage') || 0;
          if (nstage === 0 || nstage === 1) {
            flag('night_started_done', true);
            setTimeout(function () { playNightLs(); }, 600);
          } else if (nstage === 2 && !state.choice) {
            setTimeout(function () {
              state.choice = {
                chatId: 'ls', nodeId: 'night_ls',
                timeLimit: 10000, onTimeout: 'c',
                options: [
                  { k: 'a', label: '①好，我帮你看看' },
                  { k: 'b', label: '②抱歉，我也不太敢' }
                ]
              };
              save(); render();
            }, 300);
          }
        }
        /* s12 ① 分支：玩家进临爽私聊发现凌晨记录消失 */
        if (flag('s12_wait_ls_check') && !flag('morning_ls_checked')) {
          flag('morning_ls_checked', true);
          flag('s12_wait_ls_check', false);
          save();
          setTimeout(function () {
            var chatLs = state.db.chats.ls;
            if (chatLs) {
              chatLs.messages = chatLs.messages.filter(function (m) {
                return !['陈默...我宿舍有人在敲门', '你听到了吗？', '我不敢下去看…你能帮我从猫眼里看一眼吗？？', '求你了！！你一定还没睡对吧', '我进来了。', '我听到开门声了', '我好害怕', '……'].includes(m.text);
              });
              save();
              refreshChat('ls');
            }
            Toast.show('聊天记录停留在凌晨前的对话', 3200);
            /* 玩家退出聊天框后触发陈默心声 */
            startVoiceOnExit();
          }, 500);
        }
        /* 旧 s12 ① 分支兼容（原 v1.0 的 morning_started 逻辑） */
        if (flag('morning_started') && flag('s12_choice_key') === 'a' && !flag('morning_ls_checked') && !flag('s12_wait_ls_check')) {
          flag('morning_ls_checked', true);
          save();
          setTimeout(function () {
            var chatLs = state.db.chats.ls;
            if (chatLs) {
              chatLs.messages = chatLs.messages.filter(function (m) {
                return !['陈默...我宿舍有人在敲门', '你听到了吗？', '我不敢下去看…你能帮我从猫眼里看一眼吗？？', '求你了！！你一定还没睡对吧', '我进来了。', '我听到开门声了', '我好害怕', '……'].includes(m.text);
              });
              save();
              refreshChat('ls');
            }
            Toast.show('聊天记录停留在凌晨前的对话', 3200);
          }, 500);
        }
      }

      /* ---------- zx（周学姐私聊 s14） ---------- */
      if (cid === 'zx') {
        if (flag('s14_pending') && (!flag('s14_stage') || flag('s14_stage') === 1) && !_lock['s14']) {
          setTimeout(playS14Zx, 500);
        }
        if (flag('s14_stage') === 2 && !state.choice) {
          setTimeout(function () {
            state.choice = { chatId: 'zx', nodeId: 'zx_concern', options: [
              { k: 'a', label: '①问周学姐为什么这么在意规则' },
              { k: 'b', label: '②答应她然后去收拾东西' }
            ]};
            save(); render();
          }, 200);
        }
      }

      /* ---------- xuesq（许双荞私聊 s15） ---------- */
      if (cid === 'xuesq') {
        if (flag('s15_pending') && (!flag('s15_stage') || flag('s15_stage') === 1) && !_lock['s15']) {
          setTimeout(playS15Xuesq, 500);
        }
        /* 显示"出门"按钮 */
        if (flag('s15_stage') >= 2 && flag('s15_stage') <= 3) {
          addGoOutButton(root);
        }
      }
    }

    /* 陈默心声：玩家退出 ls 聊天后触发 */
    function startVoiceOnExit() {
      var timer = setInterval(function () {
        var cur = Router.current();
        if (!(cur.page === 'chat' && cur.params.id === 'ls')) {
          clearInterval(timer);
          if (!flag('s12_voice_done')) {
            flag('s12_voice_done', true);
            save();
            setTimeout(function () {
              playBlackoutText(
                '凌晨那条"有人在敲门"，干干净净地没了。\n\n可临爽明明还在群里说话。\n\n是她没发过，还是有什么东西，把那条记录吃掉了。',
                { hold: 2000 },
                function () { afterS12Branch(); }
              );
            }, 300);
          }
        }
      }, 500);
      setTimeout(function () { clearInterval(timer); }, 90000);
    }

    /* 顶部"入睡"按钮 */
    function addSleepButton(root) {
      if (root.querySelector('[data-action="do-sleep"]')) return;
      var btn = document.createElement('button');
      btn.className = 'sleep-btn-top';
      btn.setAttribute('data-action', 'do-sleep');
      btn.textContent = '入睡';
      root.appendChild(btn);
      setTimeout(function () {
        CursorGuide.show('[data-action="do-sleep"]', '提前上床躺一会吧');
      }, 500);
    }

    /* 底部"出门"按钮 */
    function addGoOutButton(root) {
      if (root.querySelector('[data-action="go-out"]')) return;
      var btn = document.createElement('button');
      btn.className = 'go-out-btn';
      btn.setAttribute('data-action', 'go-out');
      btn.textContent = '出门';
      root.appendChild(btn);
      setTimeout(function () {
        CursorGuide.show('[data-action="go-out"]', '点击出门');
      }, 500);
    }

    /* ============================================================
       23. PAGES.memoDetail 包装 —— night_scene
       ============================================================ */
    var prevMemoDetail = PAGES.memoDetail;
    PAGES.memoDetail = function (params) {
      extEnsure();
      var m = state.db.memos.find(function (x) { return x.id === params.id; });
      if (m && m.type === 'night_scene') {
        return renderNightMemo(m);
      }
      return prevMemoDetail(params);
    };

    function renderNightMemo(m) {
      var stepsHtml = (m.steps || []).map(function (s, i) {
        var style = '';
        if (s.color === 'red') style += 'color:var(--c-danger);';
        if (s.large) style += 'font-size:26px;font-weight:700;letter-spacing:4px;line-height:1.7;';
        return '<div class="memo-step" data-step="' + i + '" style="display:none;">' +
          '<div class="memo-step-text" id="nstep-' + i + '" style="' + style + '"></div>' +
          (s.button ? '<button class="memo-step-btn" data-action="night-step-btn" data-step="' + i + '" data-trigger="' + esc(s.nextTrigger || '') + '">' + esc(s.button) + '</button>' : '') +
        '</div>';
      }).join('');
      return {
        html: '<div class="page">' +
          navBar(m.title || '夜间记录') +
          '<div class="page-body">' +
            '<div class="typewriter-area" id="night-memo-container">' + stepsHtml + '</div>' +
            '<div class="px4 txt-xs txt-3 center" style="padding-bottom:var(--sp-6);">' + esc(m.time || '') + '</div>' +
          '</div>' +
        '</div>',
        mount: function (root) {
          var showStep = function (idx) {
            if (idx >= (m.steps || []).length) {
              CursorGuide.hide();
              Router.pop();
              return;
            }
            var step = m.steps[idx];
            var container = root.querySelector('[data-step="' + idx + '"]');
            var textEl = root.querySelector('#nstep-' + idx);
            if (!container || !textEl) return;
            container.style.display = 'block';
            Typewriter.run(textEl, step.text || '', { speed: step.speed || 50 }).then(function () {
              if (step.button) return;
              if (step.nextTrigger && typeof window[step.nextTrigger] === 'function') {
                setTimeout(function () {
                  try { window[step.nextTrigger](); } catch (e) { console.error(e); }
                }, step.delay || 800);
              }
              showStep(idx + 1);
            });
          };
          setTimeout(function () { showStep(0); }, 400);

          root.addEventListener('click', function (e) {
            var btn = e.target.closest('[data-action="night-step-btn"]');
            if (!btn) return;
            e.stopPropagation();
            var idx = parseInt(btn.dataset.step, 10);
            var trigger = btn.dataset.trigger;
            btn.style.display = 'none';
            if (trigger && typeof window[trigger] === 'function') {
              try { window[trigger](); } catch (e) { console.error(e); }
            }
            showStep(idx + 1);
          });
        }
      };
    }

    /* ============================================================
       24. 锁屏通知拦截 —— 保留原样
       ============================================================ */
    window.addEventListener('click', function (e) {
      var el = e.target.closest('[data-action="notif-jump"]');
      if (!el) return;
      var cur = Router.current();
      if (cur.page !== 'lock') return;
      var nid = el.dataset.id;
      if (nid === 'n_night_ls' || nid === 'n_night_ls_retry' || nid === 'n_s12') {
        e.stopPropagation();
        e.preventDefault();
        var targetChat = (nid === 'n_s12') ? 'by' : 'ls';
        promptUnlock(function (ok) {
          if (ok) {
            try { NotifService.markRead(nid); } catch (er) {}
            Router.root('home');
            setTimeout(function () { Router.push('chat', { id: targetChat }); }, 300);
          }
        });
      }
    }, true);

    function promptUnlock(cb) {
      var layers = document.getElementById('layers');
      var scrim = document.createElement('div');
      scrim.className = 'modal-scrim';
      scrim.innerHTML =
        '<div class="modal" style="background:#0b0c10;color:#fff;max-width:320px;">' +
          '<h3 style="text-align:center;color:#fff;margin-bottom:16px;">输入锁屏密码</h3>' +
          '<div class="pin-dots" id="pin-dots-popup" style="margin:20px auto;justify-content:center;">' +
            '<i></i><i></i><i></i><i></i>' +
          '</div>' +
          '<div style="text-align:center;color:#f55;font-size:12px;min-height:20px;" id="pin-msg-popup"></div>' +
          '<div class="pin-keys" id="pin-keys-popup" style="grid-template-columns:repeat(3,58px);justify-content:center;gap:8px;">' +
            [1,2,3,4,5,6,7,8,9].map(function (n) { return '<button class="pin-key" data-k="' + n + '">' + n + '</button>'; }).join('') +
            '<button class="pin-key ghost" data-k="cancel">取消</button>' +
            '<button class="pin-key" data-k="0">0</button>' +
            '<button class="pin-key ghost" data-k="del">⌫</button>' +
          '</div>' +
        '</div>';
      layers.appendChild(scrim);
      var entered = '';
      var dots = scrim.querySelectorAll('#pin-dots-popup i');
      var msg = scrim.querySelector('#pin-msg-popup');
      function refresh() { dots.forEach(function (d, i) { d.classList.toggle('on', i < entered.length); }); }
      scrim.addEventListener('click', function (ev) {
        var btn = ev.target.closest('[data-k]');
        if (!btn) {
          if (ev.target === scrim) { scrim.remove(); cb(false); }
          return;
        }
        var k = btn.dataset.k;
        if (k === 'cancel') { scrim.remove(); cb(false); return; }
        if (k === 'del') { entered = entered.slice(0, -1); refresh(); return; }
        if (entered.length >= 4) return;
        entered += k;
        refresh();
        if (entered.length === 4) {
          setTimeout(function () {
            if (entered === (state.settings && state.settings.lockPassword || '1234')) {
              scrim.remove();
              cb(true);
            } else {
              msg.textContent = '密码错误';
              entered = '';
              refresh();
            }
          }, 150);
        }
      });
    }

    /* ============================================================
       25. 事件委托
       ============================================================ */
    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-action]');
      if (!el) return;
      var a = el.dataset.action;
      if (a === 'open-redpacket') {
        e.stopPropagation();
        handleOpenRedpacket(el.dataset.rid);
        return;
      }
      if (a === 'do-sleep') {
        e.stopPropagation();
        doSleep();
        return;
      }
      if (a === 'go-out') {
        e.stopPropagation();
        handleGoOut();
        return;
      }
    }, true);

    /* ============================================================
       26. 兼容 v2.2 的 huzhu stage 4 → 5
       ============================================================ */
    if (flag('huzhu_stage') === 4) {
      flag('huzhu_stage', 2);
      save();
    }

    /* ============================================================
       27. 补触发：进各种聊天时
       ============================================================ */
    setTimeout(function () {
      extEnsure();
      var cur = Router.current();
      if (cur && cur.page === 'chat') {
        try { chatMountHook(document.querySelector('.page-body') || document.body, cur.params.id); } catch (e) {}
      }
    }, 1000);

    /* ============================================================
       28. 暴露 API
       ============================================================ */
    window.StoryExtension2 = {
      triggerNoticeV9: triggerNoticeV9,
      triggerS11: triggerS11,
      triggerS12: triggerS12,
      triggerZxPrivate: triggerZxPrivate,
      triggerXuesqPrivate: triggerXuesqPrivate,
      triggerS18GroupPost: triggerS18GroupPost,
      doSleep: doSleep,
      handleGoOut: handleGoOut,
      handleOpenRedpacket: handleOpenRedpacket,
      addRedpacketToWallet: addRedpacketToWallet,
      promptUnlock: promptUnlock,
      showFinalViolation: showFinalViolation,
      playBlackoutText: playBlackoutText,
      afterS12Branch: afterS12Branch
    };

    console.log('[story-extension-2 v2.0] 已加载：s12 补全 / s13 seesee / s14 周学姐私聊 / s15 许双荞+出门 / s16 东苑 / s17 地下室 / s18 公告V11');
  });
})();
