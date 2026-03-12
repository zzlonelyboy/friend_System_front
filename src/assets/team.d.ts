export interface teamType {
    /* */
    id: number;

    /* */
    userId: number;

    /* */
    teamName: string;

    /* */
    description: string;

    /* */
    status: number;

    /* */
    expireTime: Record<string, unknown>;

    /* */
    createTime: Record<string, unknown>;

    /* */
    updateTime: Record<string, unknown>;

    /* */
    tags: string;

    /* */
    maxNum: number;

    /* */
    userList: {
        /* */
        id: number;

        /* */
        username: string;

        /* */
        userAccount: string;

        /* */
        avatarUrl: string;

        /* */
        gender: number;

        /* */
        phone: string;

        /* */
        email: string;

        /* */
        userStatus: number;

        /* */
        createTime: Record<string, unknown>;

        /* */
        updateTime: Record<string, unknown>;

        /* */
        isDelete: number;

        /* */
        userRole: number;

        /* */
        userProfile: string;

        /* */
        tags: string;
    }[];

    /* */
    createUser: {
        /* */
        id: number;

        /* */
        username: string;

        /* */
        userAccount: string;

        /* */
        avatarUrl: string;

        /* */
        gender: number;

        /* */
        phone: string;

        /* */
        email: string;

        /* */
        userStatus: number;

        /* */
        createTime: Record<string, unknown>;

        /* */
        updateTime: Record<string, unknown>;

        /* */
        isDelete: number;

        /* */
        userRole: number;

        /* */
        userProfile: string;

        /* */
        tags: string;
    };
}