import { ProtoField, ProtoMessage } from "@saltify/typeproto";
import { PCommon, PCommonSend } from "./index.ts";

export namespace PConversation {
  export const AtRecord = ProtoMessage.of({
    id: ProtoField(1, "int64"),
    /** 被@的 ID,感觉没啥用 */
    userId: ProtoField(2, "string"),
    /** 被@的名称,感觉也没啥用 */
    nickname: ProtoField(3, "string"),
    /** At 消息所属的对话 ID(例如群 ID),感觉还没啥用 */
    chatId: ProtoField(4, "string"),
    messageContent: ProtoField(5, "string"),
    /** 发起@的对象 ID */
    sourceId: ProtoField(6, "string"),
    /** 发起@对象的名称 */
    sourceNickname: ProtoField(7, "string"),
    /** 发起@的消息序列 */
    sequence: ProtoField(8, "int64")
  });

  export const ConversationListResponseConversationItem = ProtoMessage.of({
    /** 对象 ID */
    chatId: ProtoField(1, "string"),
    /**
     * 对象类型
     *
     * {@link PCommon.ChatType}
     */
    chatType: ProtoField(2, "int32"),
    /** 备注名称 */
    conversationName: ProtoField(3, "string"),
    /** 消息内容 */
    conversationContent: ProtoField(4, "string"),
    /** 加入对话列表时间戳(毫秒) */
    sort: ProtoField(5, "int64"),
    /** 未读消息数 */
    unreadCount: ProtoField(6, "int64"),
    /** 是否被@ */
    isAt: ProtoField(7, "int64"),
    /** 头像 ID */
    avatarId: ProtoField(8, "int64"),
    /** 头像 URL */
    avatarUrl: ProtoField(9, "string"),
    updateTime: ProtoField(10, "int64"),
    /** 免打扰 */
    noNotify: ProtoField(11, "int64"),
    /** 消息发送时间戳(秒) */
    msgTime: ProtoField(12, "int64"),
    /** 是否为 VIP */
    isVip: ProtoField(13, "int64"),
    /** At 数据 */
    atRecords: ProtoField(14, AtRecord, "repeated"),
    /** 用户真实名称 */
    chatName: ProtoField(15, "string"),
    /** 认证,1-官方, 2-地区 */
    certificationLevel: ProtoField(16, "int64")
  });

  /** 列出对话 */
  export const ConversationListResponse = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    conversations: ProtoField(2, ConversationListResponseConversationItem, "repeated"),
    /** 列表中对话的数量 */
    conversationsTotal: ProtoField(3, "int64"),
    /** 对话列表的 md5 */
    hash: ProtoField(4, "string")
  });
}

export namespace PConversationSend {
  /** 获取对话列表 */
  export const ConversationListRequest = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    pagination: ProtoField(2, () => PCommonSend.RequestPagination),
    /** 上次获取对话的 MD5, 如果与服务端一致则返回空列表 */
    hash: ProtoField(3, "string")
  });
}
