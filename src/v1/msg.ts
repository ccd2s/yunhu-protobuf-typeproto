import { ProtoField, ProtoMessage } from "@saltify/typeproto";
import { PCommon, PCommonSend, PWss } from "../index.ts";

export namespace PMsg {
  export const ListMessageData = ProtoMessage.of({
    /** 消息 ID */
    msgId: ProtoField(1, "string"),
    /** 发送者 */
    sender: ProtoField(2, () => PWss.Sender),
    /** 消息位置: 左边 left/右边 right */
    direction: ProtoField(3, "string"),
    /**
     * 消息类型
     *
     * {@link PCommon.ContentType}
     */
    contentType: ProtoField(4, "int32"),
    /** 消息内容 */
    content: ProtoField(5, () => PWss.Content),
    /** 时间戳(毫秒) */
    sendTimestampMs: ProtoField(6, "uint64"),
    /** 指令 */
    cmd: ProtoField(7, () => PWss.Instruction1),
    /** 撤回消息时间 */
    recallTimestamp: ProtoField(8, "uint64"),
    /** 引用消息 ID */
    quoteMsgId: ProtoField(9, "string"),
    /** 消息序列 */
    msgSeq: ProtoField(10, "uint32"),
    /** 最后编辑时间 */
    editTimestamp: ProtoField(12, "uint64")
  });

  /**
   * 列出消息列表。同时适用于 `list-message`、`list-message-by-mid-seq`、`pic-list-message-by-mid-seq` 和 `list-message-by-seq`
   */
  export const ListMessage = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    data: ProtoField(2, ListMessageData, "repeated"),
    total: ProtoField(3, "int32")
  });

  /**
   * 发送信息响应
   */
  export const MsgSendResponse = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    sequence: ProtoField(2, "int64"),
    liveJoinToken: ProtoField(3, "string")
  });
}

export namespace PMsgSend {
  /** 媒体信息 */
  export const MediaInfo = ProtoMessage.of({
    fileName: ProtoField(1, "string"),
    etag: ProtoField(2, "string"),
    mimeType: ProtoField(3, "string"),
    type: ProtoField(4, "int64"),
    height: ProtoField(5, "int64"),
    width: ProtoField(6, "int64"),
    size: ProtoField(7, "int64"),
    storageLocation: ProtoField(8, "string"),
    extensionStr: ProtoField(9, "string")
  });

  /**
   * 发送信息。同时适用于 `edit-message`
   *
   * 响应 {@link PMsg.MsgSendResponse}
   */
  export const MsgSendRequest = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    /** 信息 ID */
    msgId: ProtoField(2, "string"),
    /** 欲发送到的信息对象 */
    chatId: ProtoField(3, "string"),
    /**
     * 欲发送到的信息对象的类别
     *
     * {@link PCommon.ChatType}
     */
    chatType: ProtoField(4, "int32"),
    content: ProtoField(5, () => PWss.Content),
    /**
     * 信息类别
     *
     * {@link PCommon.ContentType}
     */
    contentType: ProtoField(6, "int32"),
    /** 所使用命令 ID */
    instructionId: ProtoField(7, "int64", "optional"),
    /** 引用信息 ID */
    parentId: ProtoField(8, "string", "optional"),
    /** 媒体信息 */
    mediaInfo: ProtoField(9, MediaInfo, "optional")
  });

  /**
   * 按消息 ID 或 SEQ 列出消息
   */
  export const SendListMessageByMidSeq = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    /** 与 msgId 二选一，msgSeq 优先，填 -1 以使用 msgId */
    msgSeq: ProtoField(3, "int32"),
    /**
     * 欲获取的信息对象的类别
     *
     * {@link PCommon.ChatType}
     */
    chatType: ProtoField(4, "int32"),
    /** 欲获取的信息对象 */
    chatId: ProtoField(5, "string"),
    field6: ProtoField(6, "uint64", "optional"),
    /** 获取的消息数 */
    msgCount: ProtoField(7, "int32"),
    /** 与 msgSeq 二选一 */
    msgId: ProtoField(8, "string")
  });

  /**
   * 按消息 SEQ 列出消息，一般用来列出最新消息（距离最新消息大于 30 个只会返回最新消息）
   */
  export const SendListMsgBySeq = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    /** 从第 N 个消息开始，填 0 列出最新消息 */
    msgStart: ProtoField(3, "uint32"),
    /**
     * 欲获取的信息对象的类别
     *
     * {@link PCommon.ChatType}
     */
    chatType: ProtoField(4, "int32"),
    /** 欲获取的信息对象 */
    chatId: ProtoField(5, "string")
  });

  /**
   * 列出消息。列出的是指定消息 ID 前的消息
   */
  export const SendListMsg = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    /** 获取消息数 */
    msgCount: ProtoField(2, "int32"),
    /** 从指定消息 ID 开始 */
    msgId: ProtoField(3, "string"),
    /**
     * 欲获取的信息对象的类别
     *
     * {@link PCommon.ChatType}
     */
    chatType: ProtoField(4, "int32"),
    /** 欲获取的信息对象 */
    chatId: ProtoField(5, "string")
  });

  /**
   * 发送按钮点击事件
   *
   * 响应 {@link PCommon.Common}
   */
  export const ButtonReportRequest = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    /** 消息 ID */
    msgId: ProtoField(2, "string"),
    /**
     * 对象类型
     *
     * {@link PCommon.ChatType}
     */
    chatType: ProtoField(3, "int32"),
    /** 对象 ID */
    chatId: ProtoField(4, "string"),
    /** 按钮事件发送者 ID */
    senderId: ProtoField(5, "string"),
    /** 欲点击按钮的值 */
    value: ProtoField(6, "string")
  });

  /**
   * 撤回信息。同时适用于 `recall-msg-batch`
   *
   * 响应 {@link PCommon.Common}
   */
  export const RecallMsg = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    /** 要撤回的信息 ID */
    msgId: ProtoField(2, "string", "repeated"),
    /** 信息所属对象 ID */
    chatId: ProtoField(3, "string"),
    /**
     * 信息所属对象类型
     *
     * {@link PCommon.ChatType}
     */
    chatType: ProtoField(4, "int32")
  });

  /**
   * 获取消息列表内的图片
   */
  export const PicListMsgByMidSeq = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    /** 图片 ID */
    imageId: ProtoField(3, "uint64"),
    /**
     * 会话类型
     *
     * {@link PCommon.ChatType}
     */
    chatType: ProtoField(4, "int32"),
    /** 会话 ID */
    chatId: ProtoField(5, "string"),
    /** 前面（消息时间较早）的图片数量 */
    earlierQuantities: ProtoField(6, "uint64"),
    /** 后面（消息时间较新）的图片数量 */
    latestQuantities: ProtoField(7, "uint64")
  });
}
