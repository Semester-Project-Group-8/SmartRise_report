it('sends the token when the user is logged in', async () => {
    localStorage.setItem('token', 'abc123');
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => [] });

    await getDesks();

    expect(fetch).toHaveBeenCalledWith(${BASE_URL}/api/desks, {
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer abc123' }
    });
});

it('saves the token after login', () => {
    render(<AuthProvider><TestComponent /></AuthProvider>);

    fireEvent.click(screen.getByText('Login'));

    expect(screen.getByText('Token: new-token')).toBeInTheDocument();
    expect(localStorage.getItem('token')).toBe('new-token');
});