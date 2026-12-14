class MethodDemo9
{
    static displayA(): void
    {
        console.log("A");
        this.displayC();
    }
    static displayB(): void
    {
        console.log("B");
        this.displayA();
    }
    static displayC(): void
    {
        console.log("C");
        this.displayB();
    }
}
    console.log("Start");
    MethodDemo9.displayC();
    console.log("Done");
