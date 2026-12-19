import { ProtoField, ProtoMessage } from "@saltify/typeproto";
import { PCommon, PCommonSend } from "./index.ts";

export namespace PUser {
  export const User = ProtoMessage.of({
    /** 用户 ID */
    userId: ProtoField(1, "string"),
    /** 用户名 */
    nickname: ProtoField(2, "string"),
    nicknameId: ProtoField(3, "int64"),
    /** 头像 URL */
    avatarUrl: ProtoField(4, "string"),
    /** 头像 ID */
    avatarId: ProtoField(5, "int64"),
    /** 手机号 */
    phone: ProtoField(6, "string"),
    /** 邮箱 */
    email: ProtoField(7, "string"),
    /** 金币数 */
    goldCoinAmount: ProtoField(8, "double"),
    /** 是否为 VIP */
    isVip: ProtoField(9, "int64"),
    /** VIP 过期时间 */
    vipEndTime: ProtoField(10, "int64"),
    /** VIP 开通状态 */
    vipStatus: ProtoField(11, "int64"),
    /** 邀请码 */
    inviteCode: ProtoField(12, "string"),
    tokenCount: ProtoField(13, "double")
  });

  /**
   * 获取用户自身信息
   */
  export const UserInfoResponse = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    user: ProtoField(2, User)
  });

  /**
   * 勋章信息
   */
  export const Medal = ProtoMessage.of({
    /** 勋章 ID */
    id: ProtoField(1, "int64"),
    /** 勋章名称 */
    name: ProtoField(2, "string"),
    desc: ProtoField(3, "string"),
    imageUrl: ProtoField(4, "string"),
    /** 勋章顺序 */
    sort: ProtoField(5, "int64")
  });

  /**
   * 备注信息
   */
  export const UserRemarks = ProtoMessage.of({
    /** 备注名 */
    name: ProtoField(1, "string"),
    /** 手机号 */
    phone: ProtoField(2, "string"),
    /** 其他备注（格式为 JSON，示例：'[{"key":"他是","value":"我的朋友"},{"key":"职业","value":"打工人"}]'） */
    other: ProtoField(3, "string")
  });

  /**
   * 个人信息
   */
  export const UserAttr = ProtoMessage.of({
    /** 该用户上次活跃时间 */
    lastLoginTimeText: ProtoField(1, "string"),
    /** 简介 */
    introduction: ProtoField(2, "string"),
    /** 性别: 1-男，2-女，3-其他 */
    gender: ProtoField(3, "int64"),
    /** 生日时间戳 */
    birthday: ProtoField(4, "int64"),
    province: ProtoField(5, "string"),
    /** 城市 */
    city: ProtoField(6, "string"),
    /** 地区 */
    district: ProtoField(7, "string")
  });

  export const User2 = ProtoMessage.of({
    /** 用户 id */
    userId: ProtoField(1, "string"),
    /** 用户名 */
    nickname: ProtoField(2, "string"),
    /** 名称 ID */
    nicknameId: ProtoField(3, "int64"),
    /** 头像 URL */
    avatarUrl: ProtoField(4, "string"),
    /** 头像 ID */
    avatarId: ProtoField(5, "int64"),
    /** 勋章信息 */
    medals: ProtoField(6, Medal, "repeated"),
    /** 注册时间,格式: YYYY-MM-DD hh:mm:ss */
    registerTimeText: ProtoField(7, "string"),
    /** 免打扰 */
    noNotify: ProtoField(8, "int32"),
    /** 封禁 ID */
    banId: ProtoField(9, "int64"),
    /** 封禁结束时间(时间戳),永久无此项 */
    banEndTime: ProtoField(10, "int64"),
    /** 在线天数 */
    onLineDay: ProtoField(11, "int64"),
    /** 连续在线天数 */
    continuousOnLineDay: ProtoField(12, "int64"),
    /** 是否为 vip */
    isVip: ProtoField(13, "int64"),
    /** VIP 过期时间(时间戳) */
    vipEndTime: ProtoField(14, "int64"),
    /** VIP 情况 */
    vipStatus: ProtoField(15, "int64"),
    /** 黑名单 */
    blackList: ProtoField(16, "int32"),
    /** 置顶会话 */
    isSticky: ProtoField(17, "int64"),
    /** 备注信息 */
    remarks: ProtoField(18, UserRemarks),
    /** 用户资料信息 */
    attr: ProtoField(19, UserAttr),
    /** IP 归属地（国家） */
    country: ProtoField(20, "string"),
    /** 封禁原因 */
    banReason: ProtoField(21, "string")
  });

  /**
   * 获取用户信息
   *
   * - `4402` 该用户不存在
   * - `7100` 因违反相关规定，该用户被封禁
   */
  export const UserGetResponse = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    /** 数据 */
    user: ProtoField(2, User2)
  });

  /**
   * 获取自身勋章
   */
  export const GetSelfMedal = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    /** 勋章信息 */
    medal: ProtoField(2, Medal, "repeated")
  });

  /**
   * 编辑自身昵称/头像响应
   */
  export const UserEditResponse = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader)
  });

  /**
   * 在线设备列表
   */
  export const ClientsInfo = ProtoMessage.of({
    /** 用户id */
    user_id: ProtoField(1, "string"),
    /** "android"/"windows"/"Web" */
    platform: ProtoField(3, "string"),
    /** 设备ID */
    device_id: ProtoField(4, "string"),
    /** 上线时间戳 */
    login_timestamp: ProtoField(5, "int64")
  });

  /**
   * 获取在线设备
   *
   * GET /v1/user/clients
   */
  export const ClientsResponse = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    /** 设备列表（多个） */
    devices: ProtoField(2, ClientsInfo, "repeated")
  });
}

export namespace PUserSend {
  /**
   * 获取用户信息
   */
  export const UserGetRequest = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    userId: ProtoField(2, "string")
  });

  /**
   * 编辑自身昵称/头像
   *
   * 响应 {@link PUser.UserEditResponse}
   */
  export const UserEditRequest = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    /** 完整 URL(https://...) */
    avatarUrl: ProtoField(2, "string"),
    /** 修改后的名称 */
    nickname: ProtoField(3, "string")
  });
}
