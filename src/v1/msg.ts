import { ProtoField, ProtoMessage } from "@saltify/typeproto";
import { PCommon, PCommonSend, PWss } from "../index.ts";

export namespace PMsg {
  export const FileDownloadRecord = ProtoMessage.of({
    deviceId: ProtoField(1, "string"),
    downloadPath: ProtoField(2, "string"),
    createTime: ProtoField(3, "int64")
  });

  export const MsgListResponseMsgItem = ProtoMessage.of({
    /** 消息 ID */
    msgId: ProtoField(1, "string"),
    sender: ProtoField(2, () => PWss.Sender),
    /** 消息位置: 左边 left/右边 right */
    position: ProtoField(3, "string"),
    /**
     * 消息类型
     *
     * {@link PCommon.ContentType}
     */
    contentType: ProtoField(4, "int32"),
    content: ProtoField(5, () => PWss.Content),
    /** 时间戳(毫秒) */
    sendTime: ProtoField(6, "int64"),
    /** 指令 */
    instruction: ProtoField(7, () => PWss.Instruction1),
    /** 消息撤回时间 */
    isRecall: ProtoField(8, "int64"),
    /** 引用消息 ID */
    parentId: ProtoField(9, "string"),
    sequence: ProtoField(10, "int64"),
    updateTime: ProtoField(11, "int64"),
    /** 最后编辑时间 */
    editTime: ProtoField(12, "int64"),
    fileDownloadRecord: ProtoField(13, FileDownloadRecord)
  });

  /**
   * 通过消息序列列出消息响应
   */
  export const MsgListBySeqResponse = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    /** 消息数据 */
    msgs: ProtoField(2, MsgListResponseMsgItem, "repeated"),
    /** 消息数 */
    total: ProtoField(3, "int32")
  });

  /**
   * 列出消息响应
   */
  export const MsgListResponse = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    /** 消息数据 */
    msgs: ProtoField(2, MsgListResponseMsgItem, "repeated")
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
   * 通过消息序列列出消息
   *
   * 响应 {@link PMsg.MsgListBySeqResponse}
   */
  export const MsgListBySeqRequest = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    /** 获取消息数 */
    size: ProtoField(2, "int32"),
    /** 从第 N 个消息开始 */
    sequence: ProtoField(3, "int32"),
    /**
     * 对象类型
     *
     * {@link PCommon.ChatType}
     */
    chatType: ProtoField(4, "int32"),
    /** 对象 ID */
    chatId: ProtoField(5, "string"),
    beforeSize: ProtoField(6, "int32"),
    /** 获取的消息数 */
    afterSize: ProtoField(7, "int32"),
    msgId: ProtoField(8, "string")
  });

  /**
   * 列出消息
   *
   * 响应 {@link PMsg.MsgListResponse}
   */
  export const MsgListRequest = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    /** 获取消息数 */
    size: ProtoField(2, "int32"),
    /** 从指定消息 ID 开始 */
    previousMsgId: ProtoField(3, "string"),
    /**
     * 对象类型
     *
     * {@link PCommon.ChatType}
     */
    chatType: ProtoField(4, "int32"),
    /** 对象 ID */
    chatId: ProtoField(5, "string")
  });

  /**
   * 发送按钮点击事件
   *
   * 响应 {@link PCommon.ThinResponse}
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
   * 响应 {@link PCommon.ThinResponse}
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
