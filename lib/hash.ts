export async function generateHash(password: string) {
    // use bcrypt
    const bcryptHash = await Bun.password.hash(password, {
        algorithm: "bcrypt",
        cost: 4,
    });

    return bcryptHash;

}

export async function verifyHash(password : string, hashedPassword : string) {
    return await Bun.password.verify(password, hashedPassword)
}