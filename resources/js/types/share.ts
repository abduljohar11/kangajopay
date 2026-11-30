export type SharedProps = {
    name?: string;
    year?: string | number;
    poweredBy?: string;
    auth?: {
        user?: {
            name?: string;
        } | null;
    };
};
