import { ProtoField, ProtoMessage } from "@saltify/typeproto";
import { PCommon, PCommonSend } from "./index.ts";

export namespace PFriend {
  /** 聊天对象数据 */
  export const AddressBookInfo = ProtoMessage.of({
    /** 聊天对象 ID */
    id: ProtoField(1, "string"),
    /** 聊天对象备注名称 */
    name: ProtoField(2, "string"),
    /** 聊天对象头像 url */
    avatarUrl: ProtoField(3, "string"),
    /**
     * 群权限等级(普通用户无此项(数值为 0 或无此项),群主 100,管理员 2),只有群列表才有此项
     */
    isMine: ProtoField(4, "int64"),
    /** 免打扰 */
    noNotify: ProtoField(5, "int64"),
    /** typ = 1 时该机器人将不会出现在群聊邀请候选中 */
    typ: ProtoField(6, "int64"),
    isVip: ProtoField(7, "int64"),
    /** 聊天对象真实名称 */
    nickname: ProtoField(8, "string")
  });

  /** 列表数据 */
  export const AddressBookItem = ProtoMessage.of({
    /**
     * 聊天对象列表名称，为"用户"，"我加入的群聊"，"机器人"
     */
    title: ProtoField(1, "string"),
    list: ProtoField(2, AddressBookInfo, "repeated"),
    /** {@link PCommon.ChatType} */
    chatType: ProtoField(3, "int32")
  });

  /** 聊天对话列表 */
  export const AddressBookResponse = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    list: ProtoField(2, AddressBookItem, "repeated"),
    hash: ProtoField(3, "string")
  });

  /** 申请/邀请列表数据 */
  export const FriendRequestItem = ProtoMessage.of({
    /** 接收者名称 */
    recvNickname: ProtoField(1, "string"),
    /** 接收者头像 */
    recvAvatarUrl: ProtoField(2, "string"),
    /** 请求方名称 */
    senderNickname: ProtoField(3, "string"),
    /** 请求方头像 */
    senderAvatarUrl: ProtoField(4, "string"),
    /** 群组名称 */
    groupName: ProtoField(5, "string"),
    /** 群组头像 */
    groupAvatarUrl: ProtoField(6, "string"),
    /** 邀请者 ID (字段8同此含义) */
    senderId: ProtoField(7, "string"),
    userId: ProtoField(8, "string"),
    /**
     * 来源类型
     *
     * {@link PCommon.ChatType}
     */
    chatType: ProtoField(9, "int32"),
    /** 目标类型 */
    typ: ProtoField(10, "int64"),
    /** 目标 ID */
    chatId: ProtoField(11, "string"),
    /** 接收者 ID */
    recvId: ProtoField(12, "string"),
    /** 处理结果 */
    agree: ProtoField(13, "int64"),
    /** 处理时间戳 */
    agreeTime: ProtoField(14, "int64"),
    agreeReason: ProtoField(15, "string"),
    /** 邀请时间戳 */
    createTime: ProtoField(16, "int64"),
    /** 邀请时间字符串 */
    createTimeText: ProtoField(17, "string"),
    /** 请求 ID */
    requestId: ProtoField(18, "int64"),
    /** 机器人名称 */
    botName: ProtoField(19, "string"),
    /** 机器人头像 */
    botAvatarUrl: ProtoField(20, "string"),
    /** agree == 0 和 ignore == 1 时将忽略（不显示） */
    ignore: ProtoField(21, "int64"),
    /** 处理者名称 */
    operatorNickname: ProtoField(22, "string"),
    /** 备注信息 */
    remark: ProtoField(23, "string"),
    /** 是否为 VIP */
    isVip: ProtoField(24, "int64")
  });

  /** 申请/邀请列表 */
  export const FriendRequestListResponse = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    /** 请求列表 */
    friendRequests: ProtoField(2, FriendRequestItem, "repeated"),
    /** 总请求数 */
    total: ProtoField(3, "int64"),
    /** 待处理请求数 */
    nothandleTotal: ProtoField(4, "int64")
  });
}

export namespace PFriendSend {
  /** 获取通讯录列表 */
  export const AddressBookRequest = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    /** 上一次通讯录的 MD5,如果和服务端一致则返回空列表 */
    hash: ProtoField(2, "string")
  });

  /** 申请/邀请列表 */
  export const FriendRequestListRequest = ProtoMessage.of({
    pagination: ProtoField(1, () => PCommonSend.RequestPagination)
  });
}
