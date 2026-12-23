it('shows an error when the password is wrong', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: false });

    fillInAndSubmit('admin@smartrise.com', 'wrong');

    expect(await screen.findByText('Invalid email or password')).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();
});