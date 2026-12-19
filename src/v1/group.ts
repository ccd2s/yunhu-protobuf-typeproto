import { ProtoField, ProtoMessage } from "@saltify/typeproto";
import { PCommon, PCommonSend } from "./index.ts";
import { PWss } from "../index.ts";

export namespace PGroup {
  export const Group = ProtoMessage.of({
    groupId: ProtoField(1, "string"),
    name: ProtoField(2, "string"),
    avatarUrl: ProtoField(3, "string"),
    /** 头像 ID */
    avatarId: ProtoField(4, "int64"),
    introduction: ProtoField(5, "string"),
    /** 群人数 */
    headcount: ProtoField(6, "int64"),
    /** 创建者 */
    createBy: ProtoField(7, "string"),
    /** 进群免审核 */
    alwaysAgree: ProtoField(8, "int64"),
    /** 权限等级 */
    myLevel: ProtoField(9, "int64"),
    /** 历史消息 */
    readHistory: ProtoField(10, "int64"),
    /** 分类名 */
    category: ProtoField(11, "string"),
    /** 分类 ID */
    categoryId: ProtoField(12, "int64"),
    /** 是否为私有群聊 */
    private: ProtoField(13, "int32"),
    /** 免打扰 */
    noNotify: ProtoField(14, "int32"),
    /** 加入的社区 ID */
    baId: ProtoField(15, "int64"),
    /** 加入的社区名 */
    baName: ProtoField(16, "string"),
    /** 封禁 ID */
    banId: ProtoField(17, "int64"),
    /** 群聊解禁时间戳,永久无此项,时区 Asia/Shanghai */
    banEndTime: ProtoField(18, "int64"),
    /** 会话置顶 */
    isSticky: ProtoField(19, "int64"),
    /** 管理员列表 */
    admins: ProtoField(20, "string", "repeated"),
    /** 禁言截止时间,时区 UTC+8,永久禁言为 -1 */
    gag: ProtoField(21, "int64"),
    /** 被限制的消息类型,例如 1,2,3 */
    msgTypeLimit: ProtoField(22, "string"),
    /** 群主 */
    masterId: ProtoField(23, "string"),
    /** 是否加入群推荐 */
    isRecommend: ProtoField(24, "int64"),
    /** 是否被禁言 */
    isGagging: ProtoField(25, "int64"),
    /** 标签(旧版) */
    tags: ProtoField(26, "string", "repeated"),
    tagGroups: ProtoField(27, () => PWss.TagGroup, "repeated"),
    /** 我的群昵称 */
    myGroupNickname: ProtoField(28, "string"),
    /** 群口令 */
    keyword: ProtoField(29, "string"),
    /** 隐藏群成员（开启时为 1） */
    hideMember: ProtoField(30, "int64"),
    /** 禁止群成员互相加好友。注：未上线功能 */
    blockFriends: ProtoField(31, "int64"),
    /** 消息自动销毁时间 */
    autoDeleteMessage: ProtoField(32, "int64"),
    /** 禁止群成员上传文件到群云盘（开启时为 1） */
    stopMemberUploadGroupFile: ProtoField(33, "int64"),
    /** 封禁原因 */
    banReason: ProtoField(34, "string")
  });

  export const Bot = ProtoMessage.of({
    /** 机器人 ID */
    botId: ProtoField(1, "string"),
    /** 机器人名称 */
    botName: ProtoField(2, "string"),
    /** 机器人名称 ID */
    botNameId: ProtoField(3, "int64"),
    /** 机器人头像 URL */
    botAvatar: ProtoField(4, "string"),
    /** 机器人头像 ID */
    botAvatarId: ProtoField(5, "int64"),
    /** 机器人介绍 */
    botDescription: ProtoField(6, "string"),
    /** 机器人创建者 ID */
    createBy: ProtoField(7, "string"),
    /** 机器人创建时间戳 */
    createTime: ProtoField(8, "int64"),
    /** 使用人数 */
    headcount: ProtoField(9, "int64"),
    /** 是否为私有: 0-公开，1-私有 */
    private: ProtoField(10, "int32"),
    /** 是否停用: 0-启用，1-停用 */
    isStop: ProtoField(11, "int64"),
    settingJson: ProtoField(12, "string"),
    /** 自动进群: 0-不自动进群，1-自动进群 */
    alwaysAgree: ProtoField(13, "int64"),
    /**
     * 机器人类型
     *
     * {@link PCommon.BotType}
     */
    type: ProtoField(14, "int32"),
    /** 免打扰: 0-不免打扰，1-免打扰 */
    noNotify: ProtoField(15, "int32"),
    /** 封禁 ID */
    banId: ProtoField(16, "int64"),
    /** 封禁截至时间,时区 UTC+8 */
    banEndTime: ProtoField(17, "int64"),
    /** 置顶: 0-未置顶，1-已置顶 */
    isSticky: ProtoField(18, "int64"),
    /** 是否删除,客户端会显示个已删除的标,虽然说实际上压根碰不到看到这个标的情况 */
    delFlag: ProtoField(19, "int64"),
    /** 限制进群: 0-允许进群，1-限制进群 */
    groupLimit: ProtoField(20, "int64"),
    isBigModel: ProtoField(21, "int64"),
    /** 封禁原因 */
    banReason: ProtoField(22, "string")
  });

  /** 获取群聊信息 */
  export const GroupInfo = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    group: ProtoField(2, Group),
    bot: ProtoField(3, Bot, "repeated")
  });

  export const User1 = ProtoMessage.of({
    userId: ProtoField(1, "string"),
    nickname: ProtoField(2, "string"),
    nicknameId: ProtoField(3, "int64"),
    avatarUrl: ProtoField(4, "string"),
    avatarId: ProtoField(5, "int64"),
    isVip: ProtoField(6, "int64")
  });

  export const GroupMember = ProtoMessage.of({
    groupId: ProtoField(1, "string"),
    user: ProtoField(2, User1),
    /** 权限等级, 群主 100 管理员 2 普通用户无/0 */
    userLevel: ProtoField(3, "int32"),
    /** 禁言时间戳 */
    gag: ProtoField(4, "int64"),
    /** 是否被禁言 */
    isGagging: ProtoField(5, "int64")
  });

  /** 获取群成员列表 */
  export const GroupMemberListResponse = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    members: ProtoField(2, GroupMember, "repeated"),
    /** 总数 */
    membersTotal: ProtoField(3, "int64")
  });

  /** 快捷菜单 */
  export const Menu = ProtoMessage.of({
    id: ProtoField(1, "int64"),
    botId: ProtoField(2, "string"),
    menuId: ProtoField(3, "string"),
    name: ProtoField(4, "string"),
    /** 内容 */
    param: ProtoField(5, "string"),
    /** 按钮类型: 1-普通按钮 2-选中按钮 3-下拉选择 */
    menuType: ProtoField(6, "int32"),
    createTime: ProtoField(7, "int64"),
    sort: ProtoField(8, "int64"),
    hidden: ProtoField(9, "int64"),
    /** 操作类型 */
    menuAction: ProtoField(10, "int32"),
    /** 选择的选项,在选择按钮的时候也作为状态,选中为 1,未选中为 0 */
    status: ProtoField(99, "string")
  });

  /** 命令 */
  export const Instruction = ProtoMessage.of({
    id: ProtoField(1, "int64"),
    botId: ProtoField(2, "string"),
    /** 指令名 */
    name: ProtoField(3, "string"),
    /** 指令描述 */
    desc: ProtoField(4, "string"),
    /** 指令类型（1-普通指令, 2-直发指令, 5-自定义输入指令） */
    instructionType: ProtoField(5, "int32"),
    /** 输入框提示文字 */
    hintText: ProtoField(6, "string"),
    /** 输入框默认文字 */
    defaultText: ProtoField(7, "string"),
    createTime: ProtoField(8, "int64"),
    /** 和排序相关 不确定 */
    sort: ProtoField(9, "int64"),
    /** 表单 */
    customJson: ProtoField(10, "string"),
    /** 机器人名称 */
    botName: ProtoField(11, "string")
  });

  /** 获取群机器人列表 */
  export const GroupBotResponse = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    bot: ProtoField(2, Bot, "repeated"),
    instruction: ProtoField(3, Instruction, "repeated"),
    /** 快捷菜单相关 */
    menu: ProtoField(4, Menu, "repeated")
  });

  /** 获取群口令关联群聊 */
  export const InfoAddFriend = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    data: ProtoField(2, Group)
  });

  /** 创建群聊 */
  export const CreateGroup = ProtoMessage.of({
    header: ProtoField(1, () => PCommon.ResponseHeader),
    /** 新群聊 ID */
    groupId: ProtoField(2, "string")
  });
}

export namespace PGroupSend {
  /**
   * 获取群聊信息。同时适用于 `dismiss-group` 和 `bot-list`
   */
  export const GroupInfo = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    /** 群聊 ID */
    groupId: ProtoField(2, "string")
  });

  /** 编辑群聊信息 */
  export const GroupEditRequest = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    /** 目标群聊 ID */
    chatId: ProtoField(2, "string"),
    /** 群聊名称 */
    name: ProtoField(3, "string"),
    /** 群聊简介 */
    introduction: ProtoField(4, "string"),
    /** 群聊头像 url */
    avatarUrl: ProtoField(5, "string"),
    /** 进群免审核,1 为开启 */
    alwaysAgree: ProtoField(6, "int64"),
    /** 历史消息,1 为开启 */
    readHistory: ProtoField(7, "int64"),
    /** 分类名 */
    category: ProtoField(8, "string"),
    /** 分类 ID */
    categoryId: ProtoField(9, "int64"),
    /** 是否私有,1 为私有 */
    private: ProtoField(10, "int32"),
    /** 隐藏群成员 */
    hideMember: ProtoField(11, "int64"),
    /** 禁止群成员互相加好友。注：未上线功能 */
    blockFriends: ProtoField(12, "int64")
  });

  /** 获取群成员列表 */
  export const GroupMemberListRequest = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    pagination: ProtoField(2, () => PCommonSend.RequestPagination),
    /** 群聊 ID */
    groupId: ProtoField(3, "string"),
    /** 搜索关键词 */
    memberName: ProtoField(4, "string")
  });

  /** 获取群口令关联群聊 */
  export const InfoAddFriend = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    /** 欲要搜索的群口令 */
    keyword: ProtoField(2, "string")
  });

  /** 创建群聊 */
  export const CreateGroup = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    /** 群聊名称 */
    name: ProtoField(2, "string"),
    /** 群简介 */
    introduction: ProtoField(3, "string"),
    /** 头像 URL */
    avatarUrl: ProtoField(4, "string")
  });
}
