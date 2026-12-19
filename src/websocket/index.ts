import { ProtoField, ProtoMessage } from "@saltify/typeproto";
// oxlint-disable-next-line eslint/no-unused-vars
import type { PCommon } from "../index.ts";

export namespace PWss {
  export type CmdMap =
    | "heartbeat_ack"
    | "push_message"
    | "draft_input"
    | "edit_message"
    | "invite_apply"
    | "agree_invite_apply"
    | "complete_apply"
    | "login"
    | "login_ack"
    | "login_success"
    | "login_result"
    | "bot_board_message"
    | "bot_board_message_dismiss"
    | "blocked_message"
    | "stream_message"
    | "live_video_user_handle"
    | "live_video_user_cancel"
    | "live_video_user_hang_up"
    | "live_video_user_failed"
    | "live_video_user_answer"
    | "live_video_user_refuse"
    | "live_video_user_busy"
    | "group_live_invite_add"
    | "file_send_message"
    | "risk_warning"
    | "new"
    | "bye"
    | "offer"
    | "answer"
    | "candidate"
    | "leave"
    | "keepalive"
    | "updateChatName"
    | "updateChatAvatar";

  export const WSHeader = ProtoMessage.of({
    /** 请求 ID */
    reqId: ProtoField(1, "string"),
    /** 指令 */
    cmd: ProtoField(2, "string")
  });

  /**
   * 仅解析外层头部，适用于 `heartbeat_ack`、`invite_apply`、`agree_invite_apply`、`complete_apply`、`login`、`login_ack`、`login_success`、`login_result` 等未解包 `data` 的消息
   */
  export const WSMessage = ProtoMessage.of({
    header: ProtoField(1, WSHeader),
    data: ProtoField(2, "bytes")
  });

  export const TagGroup = ProtoMessage.of({
    id: ProtoField(1, "int64"),
    groupId: ProtoField(2, "string"),
    tag: ProtoField(3, "string"),
    color: ProtoField(4, "string")
  });

  export const Sender = ProtoMessage.of({
    senderId: ProtoField(1, "string"),
    /**
     * 发送者类型
     *
     * {@link PCommon.SenderType}
     */
    senderType: ProtoField(2, "int32"),
    senderNickname: ProtoField(3, "string"),
    senderAvatarUrl: ProtoField(4, "string"),
    isVip: ProtoField(5, "int64"),
    /** 标签(旧版显示) */
    tags: ProtoField(6, "string", "repeated"),
    /** 标签 */
    tagGroups: ProtoField(7, TagGroup, "repeated")
  });

  export const Instruction1 = ProtoMessage.of({
    /** 命令 ID */
    id: ProtoField(1, "int64"),
    /** 命令名称 */
    name: ProtoField(2, "string"),
    /** 命令描述 */
    desc: ProtoField(3, "string"),
    /** 指令类型（1-普通指令, 2-直发指令, 5-自定义输入指令） */
    instructionType: ProtoField(4, "int32")
  });

  export const Content = ProtoMessage.of({
    /** 消息内容 */
    text: ProtoField(1, "string"),
    /** 按钮 */
    buttons: ProtoField(2, "string"),
    /** 图片链接 */
    imageUrl: ProtoField(3, "string"),
    /** 文件名称 */
    fileName: ProtoField(4, "string"),
    /** 文件链接 */
    fileUrl: ProtoField(5, "string"),
    /** 提及的对象 ID，可以填写多个 */
    at: ProtoField(6, "string", "repeated"),
    /** 表单消息 JSON */
    formJson: ProtoField(7, "string"),
    /** 引用消息文字 */
    parent: ProtoField(8, "string"),
    /** 图片/表情 ID/文件名 */
    imageName: ProtoField(9, "string"),
    /** 文章 ID */
    postId: ProtoField(10, "string"),
    /** 文章标题 */
    postTitle: ProtoField(11, "string"),
    /** 文章内容 */
    postContent: ProtoField(12, "string"),
    /** 文章类型 */
    postContentType: ProtoField(13, "string"),
    /** 文章图片链接 */
    postImageUrl: ProtoField(14, "string", "repeated"),
    /** 个人表情 ID */
    expressionId: ProtoField(15, "string"),
    /** 引用图片直链 */
    parentImgUrl: ProtoField(16, "string"),
    /** 引用图片文件名称 */
    parentImgName: ProtoField(17, "string"),
    /** 文件/图片大小(字节) */
    fileSize: ProtoField(18, "int64"),
    /** 视频 URL */
    videoUrl: ProtoField(19, "string"),
    /** 视频时长 */
    videoDuration: ProtoField(20, "int64"),
    /** 语音 URL */
    audioUrl: ProtoField(21, "string"),
    /** 语音时长 */
    audioDuration: ProtoField(22, "int64"),
    /** 引用视频直链 */
    parentVideoUrl: ProtoField(23, "string"),
    /** 引用视频时长 */
    parentVideoDuration: ProtoField(24, "int64"),
    /** 表情 ID */
    stickerId: ProtoField(25, "int64"),
    /** 表情包 ID */
    stickerPackId: ProtoField(26, "int64"),
    /** 音视频房间加入 Token */
    liveJoinToken: ProtoField(27, "string"),
    /** 音视频通话邀请的用户 ID 列表 */
    liveInviteUserIds: ProtoField(28, "string", "repeated"),
    /** 音视频房间类型/名称 */
    liveType: ProtoField(29, "string"),
    /** 音视频通话时长 */
    liveDuration: ProtoField(30, "int64"),
    /** 音视频通话状态 */
    liveStatus: ProtoField(31, "int64"),
    /** 音视频通话状态文字 */
    liveStatusText: ProtoField(32, "string"),
    /** 图片的宽度 */
    imageWidth: ProtoField(33, "int64"),
    /** 图片的高度 */
    imageHeight: ProtoField(34, "int64"),
    /** 菜单 */
    menu: ProtoField(35, "string"),
    /** LLM 参数 */
    llmParams: ProtoField(36, "string"),
    /** 提示信息 */
    tip: ProtoField(37, "string")
  });

  export const PushMessagePayload = ProtoMessage.of({
    /** 消息 ID */
    msgId: ProtoField(1, "string"),
    /** 发送者 */
    sender: ProtoField(2, Sender),
    /** 接收者 ID */
    recvId: ProtoField(3, "string"),
    /** 会话的 ID */
    chatId: ProtoField(4, "string"),
    /**
     * 会话类型
     *
     * {@link PCommon.ChatType}
     */
    chatType: ProtoField(5, "int32"),
    /** 消息内容 */
    content: ProtoField(6, Content),
    /**
     * 消息类型
     *
     * {@link PCommon.ContentType}
     */
    contentType: ProtoField(7, "int32"),
    /** 发送时间戳(毫秒) */
    sendTime: ProtoField(8, "int64"),
    /** 指令 */
    instruction: ProtoField(9, Instruction1),
    /** 撤回标志/时间 */
    isRecall: ProtoField(10, "int64"),
    /** 引用消息 ID */
    parentId: ProtoField(11, "string"),
    /** 消息序列 */
    sequence: ProtoField(12, "int64"),
    /** 更新时间 */
    updateTime: ProtoField(13, "int64"),
    /** 编辑时间 */
    editTime: ProtoField(14, "int64")
  });

  export const PushMessageData = ProtoMessage.of({
    typeUrl: ProtoField(1, "string"),
    value: ProtoField(2, PushMessagePayload)
  });

  /**
   * 对应 cmd：`push_message`
   *
   * 同时适用于 `edit_message`, `blocked_message`
   */
  export const PushMessage = ProtoMessage.of({
    header: ProtoField(1, WSHeader),
    data: ProtoField(2, PushMessageData)
  });

  /** 草稿详情 */
  export const MsgInput = ProtoMessage.of({
    chatId: ProtoField(1, "string"),
    input: ProtoField(2, "string")
  });

  /** Data 数据层 */
  export const DraftInputData = ProtoMessage.of({
    typeUrl: ProtoField(1, "string"),
    value: ProtoField(2, MsgInput)
  });

  /**
   * 草稿同步
   *
   * 对应 cmd：`draft_input`
   */
  export const DraftInput = ProtoMessage.of({
    header: ProtoField(1, WSHeader),
    data: ProtoField(2, DraftInputData)
  });

  /** 看板 */
  export const BotBoard = ProtoMessage.of({
    botId: ProtoField(1, "string"),
    chatId: ProtoField(2, "string"),
    /** {@link PCommon.ChatType} */
    chatType: ProtoField(3, "int32"),
    content: ProtoField(4, "string"),
    /** {@link PCommon.BotBoardContentType} */
    contentType: ProtoField(5, "int32"),
    sendTime: ProtoField(6, "int64"),
    botNickname: ProtoField(7, "string")
  });

  /** Data 数据层 */
  export const BotBoardMessageData = ProtoMessage.of({
    typeUrl: ProtoField(1, "string"),
    value: ProtoField(2, BotBoard)
  });

  /**
   * 机器人看板更新推送
   *
   * 对应 cmd：`bot_board_message`、`bot_board_message_dismiss`
   */
  export const BotBoardMessage = ProtoMessage.of({
    header: ProtoField(1, WSHeader),
    data: ProtoField(2, BotBoardMessageData)
  });

  /** 音视频通话详情 */
  export const LivePayload = ProtoMessage.of({
    roomId: ProtoField(1, "string"),
    userId: ProtoField(2, "string"),
    chatId: ProtoField(3, "string"),
    /** {@link PCommon.ChatType} */
    chatType: ProtoField(4, "int32"),
    /** 类型，例如 `live_video_user_hang_up` */
    typ: ProtoField(5, "string"),
    /** 嵌套信令数据（字符串） */
    data: ProtoField(6, "string")
  });

  /** Data 数据层 */
  export const LiveMessageData = ProtoMessage.of({
    typeUrl: ProtoField(1, "string"),
    value: ProtoField(2, LivePayload)
  });

  /**
   * 音视频通话消息
   *
   * 对应 cmd：`live_*`（如 `live_video_user_handle`、`live_video_user_cancel`、`live_video_user_hang_up`、`live_video_user_failed`、`live_video_user_answer`、`live_video_user_refuse`、`live_video_user_busy`）
   */
  export const LiveMessage = ProtoMessage.of({
    header: ProtoField(1, WSHeader),
    data: ProtoField(2, LiveMessageData)
  });

  /** 群音视频通话邀请详情 */
  export const LiveInvitePayload = ProtoMessage.of({
    roomId: ProtoField(1, "string"),
    userId: ProtoField(2, "string"),
    chatId: ProtoField(3, "string"),
    /** {@link PCommon.ChatType} */
    chatType: ProtoField(4, "int32"),
    typ: ProtoField(5, "string"),
    token: ProtoField(6, "string"),
    avatarUrl: ProtoField(7, "string"),
    nickname: ProtoField(8, "string")
  });

  /** Data 数据层 */
  export const LiveInviteMessageData = ProtoMessage.of({
    typeUrl: ProtoField(1, "string"),
    value: ProtoField(2, LiveInvitePayload)
  });

  /**
   * 群音视频通话邀请
   *
   * 对应 cmd：`group_live_invite_add`
   */
  export const LiveInviteMessage = ProtoMessage.of({
    header: ProtoField(1, WSHeader),
    data: ProtoField(2, LiveInviteMessageData)
  });

  /** 流式消息详情 */
  export const StreamPayload = ProtoMessage.of({
    /** 消息 ID */
    msgId: ProtoField(1, "string"),
    /** 接收者 ID */
    recvId: ProtoField(2, "string"),
    /** 会话的 ID */
    chatId: ProtoField(3, "string"),
    /** 需要追加的消息内容 */
    text: ProtoField(4, "string")
  });

  /** Data 数据层 */
  export const StreamMessageData = ProtoMessage.of({
    typeUrl: ProtoField(1, "string"),
    value: ProtoField(2, StreamPayload)
  });

  /**
   * 流式消息
   *
   * 对应 cmd：`stream_message`
   */
  export const StreamMessage = ProtoMessage.of({
    header: ProtoField(1, WSHeader),
    data: ProtoField(2, StreamMessageData)
  });

  /** 超级文件分享详情 */
  export const FileSend = ProtoMessage.of({
    /** 分享者用户 ID */
    userId: ProtoField(1, "string"),
    /** 会话 ID */
    chatId: ProtoField(2, "string"),
    /** {@link PCommon.ChatType} */
    chatType: ProtoField(3, "int32"),
    /** 分享类别区分文本 */
    typ: ProtoField(4, "string"),
    /** 经过转义后的 json 格式发送数据 */
    data: ProtoField(5, "string"),
    /** 发送者设备唯一标识符 */
    sendDid: ProtoField(6, "string"),
    /** 会话 ID */
    sessionId: ProtoField(7, "string")
  });

  /** Data 数据层 */
  export const FileSendMessageData = ProtoMessage.of({
    typeUrl: ProtoField(1, "string"),
    value: ProtoField(2, FileSend)
  });

  /**
   * 超级文件分享
   *
   * 对应 cmd：`file_send_message`
   *
   * @description 本 WS 消息本来对应的功能已经不存在了，目前是私聊通话使用了本 WS 消息。
   */
  export const FileSendMessage = ProtoMessage.of({
    header: ProtoField(1, WSHeader),
    data: ProtoField(2, FileSendMessageData)
  });

  /** 风险提示详情 */
  export const RiskWarningPayload = ProtoMessage.of({
    chatId: ProtoField(1, "string"),
    /** {@link PCommon.ChatType} */
    chatType: ProtoField(2, "int32"),
    content: ProtoField(3, "string")
  });

  /** Data 数据层 */
  export const RiskWarningMessageData = ProtoMessage.of({
    typeUrl: ProtoField(1, "string"),
    value: ProtoField(2, RiskWarningPayload)
  });

  /**
   * 风险提示
   *
   * 对应 cmd：`risk_warning`
   */
  export const RiskWarningMessage = ProtoMessage.of({
    header: ProtoField(1, WSHeader),
    data: ProtoField(2, RiskWarningMessageData)
  });

  /** 通用消息详情 */
  export const CommonPayload = ProtoMessage.of({
    userId: ProtoField(1, "string"),
    otherId: ProtoField(2, "string"),
    info: ProtoField(3, "string"),
    typ: ProtoField(4, "string")
  });

  /** Data 数据层 */
  export const CommonMessageData = ProtoMessage.of({
    typeUrl: ProtoField(1, "string"),
    value: ProtoField(2, CommonPayload)
  });

  /**
   * 通用消息
   *
   * 对应 cmd：`new`、`bye`、`offer`、`answer`、`candidate`、`leave`、`keepalive`
   */
  export const CommonMessage = ProtoMessage.of({
    header: ProtoField(1, WSHeader),
    data: ProtoField(2, CommonMessageData)
  });

  /** 更新会话名称详情 */
  export const UpdateChatNamePayload = ProtoMessage.of({
    chatId: ProtoField(1, "string"),
    /** {@link PCommon.ChatType} */
    chatType: ProtoField(2, "int32"),
    name: ProtoField(3, "string")
  });

  /** Data 数据层 */
  export const UpdateChatNameData = ProtoMessage.of({
    typeUrl: ProtoField(1, "string"),
    value: ProtoField(2, UpdateChatNamePayload)
  });

  /**
   * 更新会话名称
   *
   * 对应 cmd：`updateChatName`
   */
  export const UpdateChatName = ProtoMessage.of({
    header: ProtoField(1, WSHeader),
    data: ProtoField(2, UpdateChatNameData)
  });

  /** 更新会话头像详情 */
  export const UpdateChatAvatarPayload = ProtoMessage.of({
    chatId: ProtoField(1, "string"),
    /** {@link PCommon.ChatType} */
    chatType: ProtoField(2, "int32"),
    avatarUrl: ProtoField(3, "string")
  });

  /** Data 数据层 */
  export const UpdateChatAvatarData = ProtoMessage.of({
    typeUrl: ProtoField(1, "string"),
    value: ProtoField(2, UpdateChatAvatarPayload)
  });

  /**
   * 更新会话头像
   *
   * 对应 cmd：`updateChatAvatar`
   */
  export const UpdateChatAvatar = ProtoMessage.of({
    header: ProtoField(1, WSHeader),
    data: ProtoField(2, UpdateChatAvatarData)
  });
}
