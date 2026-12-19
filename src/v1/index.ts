import { ProtoField, ProtoMessage } from "@saltify/typeproto";

export namespace PCommon {
  /** 响应头 */
  export const ResponseHeader = ProtoMessage.of({
    trackId: ProtoField(1, "int64"),
    /**
     * 请求状态码
     *
     * {@link CodeStatus}
     */
    code: ProtoField(2, "int32"),
    /** 返回消息 */
    message: ProtoField(3, "string")
  });

  /** 通用状态响应 */
  export const ThinResponse = ProtoMessage.of({
    header: ProtoField(1, ResponseHeader)
  });

  /* 会话类型 */
  export const ChatType = {
    CT_UNKNOWN: 0,
    CT_P2P: 1,
    CT_GROUP: 2,
    CT_BOT: 3
  } as const satisfies Record<string, number>;

  /* 用户关系 */
  export const UserRelation = {
    UR_STRANGER: 0,
    UR_FRIEND: 1
  } as const satisfies Record<string, number>;

  /* 机器人类型 */
  export const BotType = {
    BOT_TYPE_NORMAL: 0,
    /** 系统通知 Bot 不允许邀请进群 */
    BOT_TYPE_NOTICE: 1
  } as const satisfies Record<string, number>;

  /* 内容类型 */
  export const ContentType = {
    CONTENT_TYPE_UNKNOWN: 0,
    CONTENT_TYPE_TEXT: 1,
    CONTENT_TYPE_IMAGE: 2,
    CONTENT_TYPE_MARKDOWN: 3,
    CONTENT_TYPE_FILE: 4,
    CONTENT_TYPE_FORM: 5,
    CONTENT_TYPE_POST: 6,
    CONTENT_TYPE_EXPRESSION: 7,
    CONTENT_TYPE_HTML: 8,
    CONTENT_TYPE_TIP: 9,
    CONTENT_TYPE_VIDEO: 10,
    CONTENT_TYPE_AUDIO: 11,
    CONTENT_TYPE_LIVE_VIDEO: 12,
    CONTENT_TYPE_LIVE_AUDIO: 13,
    CONTENT_TYPE_A2UI: 14
  } as const satisfies Record<string, number>;

  /* 请求状态码 */
  export const CodeStatus = {
    CS_UNKNOWN: 0,
    CS_SUCCESS: 1,
    CS_NOT_LOGIN: 2,
    CS_NO_PERMISSION: 3,
    CS_NETWORK_ERROR: 4,
    CS_PARAMS_ERROR: 1100,
    CS_BOT_NOT_FOUND: 4401,
    CS_USER_NOT_FOUND: 4402,
    CS_GROUP_NOT_FOUND: 4403,
    CS_NOT_FRIENDS: 4404,
    CS_INTERNAL_ERROR: 5500,
    CS_CHAT_BAN: 7100,
    CS_USER_BAN: 7200,
    CS_MESSAGE_NOT_FOUND: 8100
  } as const satisfies Record<string, number>;

  /* 发送者类型 */
  export const SenderType = {
    SENDER_TYPE_UNKNOWN: 0,
    SENDER_TYPE_USER: 1,
    SENDER_TYPE_SYSTEM: 2,
    SENDER_TYPE_BOT: 3
  } as const satisfies Record<string, number>;

  /* 看板内容类型 */
  export const BotBoardContentType = {
    BOT_BOARD_CONTENT_TYPE_UNKNOWN: 0,
    BOT_BOARD_CONTENT_TYPE_TEXT: 1,
    BOT_BOARD_CONTENT_TYPE_MARKDOWN: 2,
    BOT_BOARD_CONTENT_TYPE_HTML: 3,
    BOT_BOARD_CONTENT_TYPE_CUSTOM: 4,
    BOT_BOARD_CONTENT_TYPE_OTHER: 9
  } as const satisfies Record<string, number>;
}

export namespace PCommonSend {
  /** 请求头 */
  export const RequestHeader = ProtoMessage.of({
    reqId: ProtoField(1, "int64"),
    userId: ProtoField(2, "int64")
  });

  /** 分页参数 */
  export const RequestPagination = ProtoMessage.of({
    /** 分页大小 */
    size: ProtoField(1, "int32"),
    /** 页数 */
    page: ProtoField(2, "int32")
  });
}

export * from "./friend.ts";
export * from "./group.ts";
export * from "./msg.ts";
export * from "./user.ts";
export * from "./instruction.ts";
export * from "./group-tag.ts";
export * from "./bot.ts";
export * from "./conversation.ts";
