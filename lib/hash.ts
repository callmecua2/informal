export async function generateHash(input: string) {
    // use bcrypt
    const bcryptHash = await Bun.password.hash(input, {
        algorithm: "bcrypt",
        cost: 4,
    });

    return bcryptHash;

}

export async function verifyHash(input : string, storedHash : string) {
    return await Bun.password.verify(input, storedHash)
}