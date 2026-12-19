import { ProtoField, ProtoMessage } from "@saltify/typeproto";
import { PCommonSend } from "./index.ts";
// oxlint-disable-next-line eslint/no-unused-vars
import type { PGroup } from "./group.ts";

export namespace PGroupTagSend {
  /**
   * 获取标签绑定的用户列表
   *
   * 响应 {@link PGroup.GroupMemberListResponse}
   */
  export const TagMember = ProtoMessage.of({
    header: ProtoField(1, () => PCommonSend.RequestHeader),
    pagination: ProtoField(2, () => PCommonSend.RequestPagination),
    /** 标签所处群聊 ID */
    groupId: ProtoField(3, "string"),
    /** 标签 ID */
    tagId: ProtoField(4, "int64")
  });
}
